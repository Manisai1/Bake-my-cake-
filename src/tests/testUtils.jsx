import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { PicksProvider } from "../context/PicksContext";

export function renderWithProviders(ui, { route = "/" } = {}) {
  window.history.pushState({}, "Test page", route);
  return render(
    <MemoryRouter initialEntries={[route]}>
      <PicksProvider>{ui}</PicksProvider>
    </MemoryRouter>
  );
}

export const mockDesserts = [
  { id: 1, name: "Chocolate Truffle Cake", type: "Cake", price: 450, rating: 4.8, emoji: "🍫", description: "Rich cake." },
  { id: 2, name: "Red Velvet Cupcake", type: "Cupcake", price: 90, rating: 4.6, emoji: "🧁", description: "Classic cupcake." },
  { id: 3, name: "Choco Chip Cookie", type: "Cookie", price: 40, rating: 4.5, emoji: "🍪", description: "Crispy cookie." },
];
