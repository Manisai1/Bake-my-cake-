import React, { createContext, useContext, useReducer, useEffect, useMemo } from "react";

const STORAGE_KEY = "bakeMyCake.myPicks";

const PicksContext = createContext(undefined);

function loadInitialPicks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    // Corrupt/unavailable storage should never crash the app
    return [];
  }
}

function picksReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_PICK": {
      const item = action.payload;
      const exists = state.some((p) => p.id === item.id);
      return exists ? state.filter((p) => p.id !== item.id) : [...state, item];
    }
    case "REMOVE_PICK":
      return state.filter((p) => p.id !== action.payload.id);
    case "CLEAR_PICKS":
      return [];
    case "HYDRATE":
      return action.payload || [];
    default:
      return state;
  }
}

export function PicksProvider({ children }) {
  const [picks, dispatch] = useReducer(picksReducer, [], loadInitialPicks);

  // Persist to localStorage whenever picks change
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(picks));
    } catch {
      // ignore storage write failures (e.g. private browsing quota)
    }
  }, [picks]);

  const togglePick = (item) => dispatch({ type: "TOGGLE_PICK", payload: item });
  const removePick = (item) => dispatch({ type: "REMOVE_PICK", payload: item });
  const clearPicks = () => dispatch({ type: "CLEAR_PICKS" });
  const isPicked = (id) => picks.some((p) => p.id === id);

  const insights = useMemo(() => {
    const totalSelections = picks.length;

    if (totalSelections === 0) {
      return {
        totalSelections: 0,
        averagePrice: 0,
        mostPickedType: "—",
        typeBreakdown: {},
      };
    }

    const totalPrice = picks.reduce((sum, p) => sum + Number(p.price || 0), 0);
    const averagePrice = totalPrice / totalSelections;

    const typeBreakdown = picks.reduce((acc, p) => {
      acc[p.type] = (acc[p.type] || 0) + 1;
      return acc;
    }, {});

    const mostPickedType = Object.entries(typeBreakdown).sort(
      (a, b) => b[1] - a[1]
    )[0][0];

    return { totalSelections, averagePrice, mostPickedType, typeBreakdown };
  }, [picks]);

  const value = { picks, togglePick, removePick, clearPicks, isPicked, insights };

  return <PicksContext.Provider value={value}>{children}</PicksContext.Provider>;
}

export function usePicks() {
  const ctx = useContext(PicksContext);
  if (ctx === undefined) {
    throw new Error("usePicks must be used within a PicksProvider");
  }
  return ctx;
}

export default PicksContext;
