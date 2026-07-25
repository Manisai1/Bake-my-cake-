import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import { renderWithProviders } from "./testUtils";
import { fetchDesserts } from "../services/api";

jest.mock("../services/api");

describe("Routing & Navigation", () => {
  beforeEach(() => {
    fetchDesserts.mockResolvedValue([]);
    window.localStorage.clear();
  });

  test("renders Home page by default at '/'", async () => {
    renderWithProviders(<App />, { route: "/" });
    expect(await screen.findByText(/Browse the Bakery Catalog/i)).toBeInTheDocument();
  });

  test("navigates to My Picks page when nav link is clicked", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText(/Browse the Bakery Catalog/i);

    fireEvent.click(screen.getByRole("link", { name: /My Picks/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /My Picks/i })).toBeInTheDocument();
    });
  });

  test("navigates to Insights page when nav link is clicked", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText(/Browse the Bakery Catalog/i);

    fireEvent.click(screen.getByRole("link", { name: /Insights/i }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: /Insights/i })).toBeInTheDocument();
    });
  });

  test("navigation is client-side (no full reloads) and preserves app shell", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText(/Browse the Bakery Catalog/i);

    fireEvent.click(screen.getByRole("link", { name: /Insights/i }));
    await screen.findByRole("heading", { name: /Insights/i });

    // Navbar brand should still be present -- confirms SPA shell persisted, not a hard navigation
    expect(screen.getAllByText(/Bake My Cake/i).length).toBeGreaterThan(0);
  });

  test("shows 404 fallback for unknown routes", async () => {
    renderWithProviders(<App />, { route: "/unknown-page" });
    expect(await screen.findByText(/404/i)).toBeInTheDocument();
  });
});
