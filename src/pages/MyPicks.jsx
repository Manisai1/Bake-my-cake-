import React from "react";
import { Link } from "react-router-dom";
import { usePicks } from "../context/PicksContext";

export default function MyPicks() {
  const { picks, removePick, clearPicks } = usePicks();

  return (
    <section className="page page--picks">
      <div className="page__header">
        <h1>My Picks</h1>
        <p className="page__subtitle">
          Items you've selected from the catalog. They stay saved even after you close the tab.
        </p>
      </div>

      {picks.length === 0 ? (
        <div className="empty-state">
          <p>You haven't picked anything yet.</p>
          <Link to="/" className="link-btn">
            Browse the catalog →
          </Link>
        </div>
      ) : (
        <>
          <div className="picks-actions">
            <span>{picks.length} item{picks.length !== 1 ? "s" : ""} selected</span>
            <button type="button" className="clear-btn" onClick={clearPicks}>
              Clear all
            </button>
          </div>
          <ul className="picks-list">
            {picks.map((item) => (
              <li key={item.id} className="picks-list__item">
                <span className="picks-list__emoji" aria-hidden="true">
                  {item.emoji}
                </span>
                <div className="picks-list__info">
                  <strong>{item.name}</strong>
                  <span className="picks-list__type">{item.type}</span>
                </div>
                <span className="picks-list__price">₹{item.price}</span>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removePick(item)}
                  aria-label={`Remove ${item.name} from picks`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
