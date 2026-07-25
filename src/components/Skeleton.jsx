import React from "react";

export default function Skeleton({ count = 6 }) {
  return (
    <div className="grid" data-testid="skeleton-loader">
      {Array.from({ length: count }).map((_, idx) => (
        <div className="card card--skeleton" key={idx}>
          <div className="skeleton-block skeleton-emoji" />
          <div className="skeleton-block skeleton-line" />
          <div className="skeleton-block skeleton-line skeleton-line--short" />
          <div className="skeleton-block skeleton-line" />
          <div className="skeleton-block skeleton-btn" />
        </div>
      ))}
    </div>
  );
}
