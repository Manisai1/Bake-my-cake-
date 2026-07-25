import React from "react";
import { Link } from "react-router-dom";
import { usePicks } from "../context/PicksContext";
import StatCard from "../components/StatCard";

export default function Insights() {
  const { insights } = usePicks();
  const { totalSelections, averagePrice, mostPickedType, typeBreakdown } = insights;

  if (totalSelections === 0) {
    return (
      <section className="page page--insights">
        <div className="page__header">
          <h1>Insights</h1>
          <p className="page__subtitle">Metrics update automatically as you pick items.</p>
        </div>
        <div className="empty-state">
          <p>No picks yet — insights will appear once you select some desserts.</p>
          <Link to="/" className="link-btn">
            Browse the catalog →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page page--insights">
      <div className="page__header">
        <h1>Insights</h1>
        <p className="page__subtitle">A live snapshot of your dessert picks.</p>
      </div>

      <div className="stat-grid">
        <StatCard label="Total Selections" value={totalSelections} icon="🧾" />
        <StatCard label="Average Price" value={`₹${averagePrice.toFixed(2)}`} icon="💰" />
        <StatCard label="Most-Picked Type" value={mostPickedType} icon="🏆" />
      </div>

      <div className="breakdown">
        <h2>Breakdown by Type</h2>
        <ul className="breakdown__list">
          {Object.entries(typeBreakdown)
            .sort((a, b) => b[1] - a[1])
            .map(([type, count]) => (
              <li key={type} className="breakdown__row">
                <span>{type}</span>
                <div className="breakdown__bar-track">
                  <div
                    className="breakdown__bar-fill"
                    style={{ width: `${(count / totalSelections) * 100}%` }}
                  />
                </div>
                <span>{count}</span>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
