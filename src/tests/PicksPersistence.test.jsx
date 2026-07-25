import React from "react";
import { screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "../App";
import { renderWithProviders, mockDesserts } from "./testUtils";
import { fetchDesserts } from "../services/api";

jest.mock("../services/api");

const STORAGE_KEY = "bakeMyCake.myPicks";

describe("My Picks persistence (localStorage)", () => {
  beforeEach(() => {
    fetchDesserts.mockResolvedValue(mockDesserts);
    window.localStorage.clear();
  });

  test("saves picks to localStorage when an item is added", async () => {
    renderWithProviders(<App />, { route: "/" });

    const cardTitle = await screen.findByText("Choco Chip Cookie");
    fireEvent.click(
      within(cardTitle.closest("article")).getByRole("button", { name: /Add to Picks/i })
    );

    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(stored).toHaveLength(1);
      expect(stored[0].name).toBe("Choco Chip Cookie");
    });
  });

  test("hydrates picks from localStorage on load", async () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([mockDesserts[1]]));

    renderWithProviders(<App />, { route: "/my-picks" });

    expect(await screen.findByText("Red Velvet Cupcake")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /My Picks 1/i })).toBeInTheDocument();
  });

  test("clearing all picks empties localStorage", async () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mockDesserts));

    renderWithProviders(<App />, { route: "/my-picks" });

    await screen.findByText("Chocolate Truffle Cake");
    fireEvent.click(screen.getByRole("button", { name: /Clear all/i }));

    await waitFor(() => {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      expect(stored).toHaveLength(0);
    });
    expect(screen.getByText(/haven't picked anything yet/i)).toBeInTheDocument();
  });

  test("gracefully falls back to empty picks when localStorage has corrupt data", async () => {
    window.localStorage.setItem(STORAGE_KEY, "{not-valid-json");

    renderWithProviders(<App />, { route: "/my-picks" });

    expect(await screen.findByText(/haven't picked anything yet/i)).toBeInTheDocument();
  });
});
