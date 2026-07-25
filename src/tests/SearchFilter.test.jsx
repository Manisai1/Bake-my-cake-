import React from "react";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import { renderWithProviders, mockDesserts } from "./testUtils";
import { fetchDesserts } from "../services/api";

jest.mock("../services/api");

describe("Home: search, filter & sort", () => {
  beforeEach(() => {
    fetchDesserts.mockResolvedValue(mockDesserts);
    window.localStorage.clear();
  });

  test("shows skeleton loader while fetching, then renders catalog", async () => {
    renderWithProviders(<App />, { route: "/" });
    expect(screen.getByTestId("skeleton-loader")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByTestId("skeleton-loader")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Chocolate Truffle Cake")).toBeInTheDocument();
  });

  test("shows a fallback error message when the fetch fails, with retry", async () => {
    fetchDesserts.mockRejectedValueOnce(new Error("Network error: couldn't reach the bakery catalog."));

    renderWithProviders(<App />, { route: "/" });

    expect(await screen.findByRole("alert")).toHaveTextContent(/network error/i);

    fetchDesserts.mockResolvedValueOnce(mockDesserts);
    fireEvent.click(screen.getByRole("button", { name: /Retry/i }));

    expect(await screen.findByText("Chocolate Truffle Cake")).toBeInTheDocument();
  });

  test("filters catalog results by search term", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText("Chocolate Truffle Cake");

    fireEvent.change(screen.getByLabelText(/Search desserts/i), {
      target: { value: "cookie" },
    });

    await waitFor(() => {
      expect(screen.getByText("Choco Chip Cookie")).toBeInTheDocument();
      expect(screen.queryByText("Chocolate Truffle Cake")).not.toBeInTheDocument();
      expect(screen.queryByText("Red Velvet Cupcake")).not.toBeInTheDocument();
    });
  });

  test("filters catalog results by dessert type chip", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText("Chocolate Truffle Cake");

    fireEvent.click(screen.getByRole("button", { name: "Cupcake" }));

    await waitFor(() => {
      expect(screen.getByText("Red Velvet Cupcake")).toBeInTheDocument();
      expect(screen.queryByText("Choco Chip Cookie")).not.toBeInTheDocument();
    });
  });

  test("toggles sort order between low-to-high and high-to-low", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText("Chocolate Truffle Cake");

    const sortButton = screen.getByRole("button", { name: /Sort by price/i });
    expect(sortButton).toHaveTextContent(/Low → High/i);

    fireEvent.click(sortButton);
    expect(sortButton).toHaveTextContent(/High → Low/i);

    const cardTitles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    // Highest priced (Chocolate Truffle Cake, ₹450) should come first when sorted desc
    expect(cardTitles[0]).toBe("Chocolate Truffle Cake");
  });

  test("shows empty state message when no items match filters", async () => {
    renderWithProviders(<App />, { route: "/" });
    await screen.findByText("Chocolate Truffle Cake");

    fireEvent.change(screen.getByLabelText(/Search desserts/i), {
      target: { value: "nonexistent-dessert-xyz" },
    });

    expect(await screen.findByText(/No desserts match/i)).toBeInTheDocument();
  });
});
