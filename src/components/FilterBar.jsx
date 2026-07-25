import React from "react";

export default function FilterBar({ types, activeType, onTypeChange, sortOrder, onSortToggle }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__types" role="group" aria-label="Filter by dessert type">
        <button
          type="button"
          className={"chip" + (activeType === "All" ? " chip--active" : "")}
          onClick={() => onTypeChange("All")}
        >
          All
        </button>
        {types.map((type) => (
          <button
            key={type}
            type="button"
            className={"chip" + (activeType === type ? " chip--active" : "")}
            onClick={() => onTypeChange(type)}
          >
            {type}
          </button>
        ))}
      </div>
      <button type="button" className="sort-toggle" onClick={onSortToggle}>
        Sort by price: {sortOrder === "asc" ? "Low → High ⬆" : "High → Low ⬇"}
      </button>
    </div>
  );
}
