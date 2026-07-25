import React, { useEffect, useMemo, useState, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import CatalogCard from "../components/CatalogCard";
import Skeleton from "../components/Skeleton";
import ErrorMessage from "../components/ErrorMessage";
import { fetchDesserts } from "../services/api";

export default function Home() {
  const [desserts, setDesserts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  const loadCatalog = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchDesserts();
      setDesserts(data);
      setStatus("success");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const types = useMemo(
    () => Array.from(new Set(desserts.map((d) => d.type))).sort(),
    [desserts]
  );

  const visibleDesserts = useMemo(() => {
    let list = [...desserts];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((d) => d.name.toLowerCase().includes(q));
    }

    if (activeType !== "All") {
      list = list.filter((d) => d.type === activeType);
    }

    list.sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));

    return list;
  }, [desserts, search, activeType, sortOrder]);

  return (
    <section className="page page--home">
      <div className="page__header">
        <h1>Browse the Bakery Catalog</h1>
        <p className="page__subtitle">
          Search, filter, and pick your favorite treats. Your picks are saved automatically.
        </p>
      </div>

      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        {status === "success" && (
          <FilterBar
            types={types}
            activeType={activeType}
            onTypeChange={setActiveType}
            sortOrder={sortOrder}
            onSortToggle={() => setSortOrder((s) => (s === "asc" ? "desc" : "asc"))}
          />
        )}
      </div>

      {status === "loading" && <Skeleton count={6} />}

      {status === "error" && <ErrorMessage message={error} onRetry={loadCatalog} />}

      {status === "success" && (
        <>
          <p className="result-count">
            {visibleDesserts.length} item{visibleDesserts.length !== 1 ? "s" : ""} found
          </p>
          {visibleDesserts.length === 0 ? (
            <p className="empty-state">No desserts match your search/filter. Try something else!</p>
          ) : (
            <div className="grid">
              {visibleDesserts.map((item) => (
                <CatalogCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
