import React from "react";
import { usePicks } from "../context/PicksContext";

export default function CatalogCard({ item }) {
  const { isPicked, togglePick } = usePicks();
  const picked = isPicked(item.id);

  return (
    <article className={"card" + (picked ? " card--picked" : "")}>
      <div className="card__emoji" aria-hidden="true">
        {item.emoji}
      </div>
      <h3 className="card__title">{item.name}</h3>
      <p className="card__type">{item.type}</p>
      <p className="card__desc">{item.description}</p>
      <div className="card__meta">
        <span className="card__price">₹{item.price}</span>
        <span className="card__rating">⭐ {item.rating}</span>
      </div>
      <button
        type="button"
        className={"pick-btn" + (picked ? " pick-btn--active" : "")}
        onClick={() => togglePick(item)}
        aria-pressed={picked}
      >
        {picked ? "✓ Added to Picks" : "+ Add to Picks"}
      </button>
    </article>
  );
}
