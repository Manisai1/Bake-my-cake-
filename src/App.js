import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { PicksProvider } from "./context/PicksContext";
import "./styles/App.css";

function App() {
  return (
    <PicksProvider>
      <div className="app">
        <Navbar />
        <main className="app__main">
          <AppRoutes />
        </main>
        <footer className="app__footer">
          <p>🍰 Bake My Cake — Campus Bakery Catalog &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </PicksProvider>
  );
}

export default App;
