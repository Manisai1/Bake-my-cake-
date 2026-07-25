import React from "react";
import { NavLink } from "react-router-dom";
import { usePicks } from "../context/PicksContext";

export default function Navbar() {
  const { picks } = usePicks();

  const linkClass = ({ isActive }) => "nav-link" + (isActive ? " nav-link--active" : "");

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span role="img" aria-label="cake">🍰</span> Bake My Cake
      </div>
      <nav className="navbar__links" aria-label="Main navigation">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/my-picks" className={linkClass}>
          {"My Picks "}
          {picks.length > 0 && <span className="badge">{picks.length}</span>}
        </NavLink>
        <NavLink to="/insights" className={linkClass}>
          Insights
        </NavLink>
      </nav>
    </header>
  );
}
