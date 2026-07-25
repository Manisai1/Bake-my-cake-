import React from "react";
import { screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "../App";
import { renderWithProviders, mockDesserts } from "./testUtils";
import { fetchDesserts } from "../services/api";

jest.mock("../services/api");

describe("Cross-component My Picks synchronization", () => {
  beforeEach(() => {
    fetchDesserts.mockResolvedValue(mockDesserts);
    window.localStorage.clear();
  });

  test("adding a pick on Home reflects in the nav badge and My Picks page", async () => {
    renderWithProviders(<App />, { route: "/" });

    const cardTitle = await screen.findByText("Chocolate Truffle Cake");
    const card = cardTitle.closest("article");
    const addButton = within(card).getByRole("button", { name: /Add to Picks/i });

    fireEvent.click(addButton);

    // Nav badge should update to show 1 pick
    await waitFor(() => {
      expect(screen.getByRole("link", { name: /My Picks 1/i })).toBeInTheDocument();
    });

    // Navigate to My Picks and confirm the item appears there too
    fireEvent.click(screen.getByRole("link", { name: /My Picks 1/i }));

    await waitFor(() => {
      expect(screen.getAllByText("Chocolate Truffle Cake").length).toBeGreaterThan(0);
    });
  });

  test("removing a pick from My Picks updates Home button state and Insights", async () => {
    renderWithProviders(<App />, { route: "/" });

    const cardTitle = await screen.findByText("Red Velvet Cupcake");
    const card = cardTitle.closest("article");
    fireEvent.click(within(card).getByRole("button", { name: /Add to Picks/i }));

    await waitFor(() => expect(within(card).getByText(/Added to Picks/i)).toBeInTheDocument());

    // Go to My Picks and remove it
    fireEvent.click(screen.getByRole("link", { name: /My Picks/i }));
    await screen.findByText("Red Velvet Cupcake");
    fireEvent.click(screen.getByRole("button", { name: /Remove Red Velvet Cupcake/i }));

    await waitFor(() => {
      expect(screen.queryByText("Red Velvet Cupcake")).not.toBeInTheDocument();
    });

    // Go back Home -- the button should reset to "Add to Picks"
    fireEvent.click(screen.getByRole("link", { name: /^Home$/i }));
    const homeCardTitle = await screen.findByText("Red Velvet Cupcake");
    const homeCard = homeCardTitle.closest("article");
    expect(within(homeCard).getByText(/\+ Add to Picks/i)).toBeInTheDocument();
  });

  test("Insights dashboard updates dynamically as picks change", async () => {
    renderWithProviders(<App />, { route: "/" });

    const cookieTitle = await screen.findByText("Choco Chip Cookie");
    fireEvent.click(within(cookieTitle.closest("article")).getByRole("button", { name: /Add to Picks/i }));

    fireEvent.click(screen.getByRole("link", { name: /Insights/i }));

    await waitFor(() => {
      expect(screen.getByText("₹40.00")).toBeInTheDocument(); // Average Price
    });
    const statValues = document.querySelectorAll(".stat-card__value");
    expect(statValues[0]).toHaveTextContent("1"); // Total Selections
    expect(statValues[2]).toHaveTextContent("Cookie"); // Most-picked type
  });
});

