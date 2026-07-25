import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import MyPicks from "../pages/MyPicks";
import Insights from "../pages/Insights";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/my-picks" element={<MyPicks />} />
      <Route path="/insights" element={<Insights />} />
      <Route
        path="*"
        element={
          <section className="page">
            <h1>404 — Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
          </section>
        }
      />
    </Routes>
  );
}
