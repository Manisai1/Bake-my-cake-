import React from "react";

export default function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" aria-hidden="true">{icon}</div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__label">{label}</div>
    </div>
  );
}
