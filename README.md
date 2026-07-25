# Bake My Cake — Catalog & Picks (Enhanced SPA)

An enhanced, multi-view React Single Page Application for a campus bakery catalog.
Built on top of a basic catalog app, this version introduces structured routing,
centralized state management, persistent "My Picks", a live Insights dashboard,
and a full Jest + React Testing Library test suite.

## Features

- **Multi-page navigation** — Home, My Picks, and Insights, powered by React Router
  (client-side routing, no full page reloads).
- **Scalable folder structure** — `pages/`, `components/`, `routes/`, `services/`, `context/`.
- **Centralized state management** — a `PicksContext` (Context API + `useReducer`)
  keeps My Picks in sync across every route.
- **Persistent picks** — selections are saved to `localStorage` and rehydrated on reload.
- **Enhanced catalog experience** — search, type filters, and price sorting, all preserved
  while navigating between views.
- **Insights dashboard** — total selections, average price, most-picked dessert type,
  and a per-type breakdown, all updating dynamically as picks change.
- **Robust data handling** — Axios + async/await, skeleton loading UI, and friendly
  fallback error messages with a retry action.
- **Responsive, mobile-first UI** — with hover states and subtle transitions.
- **Testing** — 22 Jest + RTL tests covering routing, cross-component state sync,
  My Picks persistence, and search/filter/sort behavior.

## Project Structure

```
bake-my-cake-spa/
├── public/
│   ├── index.html
│   └── desserts.json        # mock catalog data, fetched via Axios
├── src/
│   ├── components/          # Navbar, SearchBar, FilterBar, CatalogCard, Skeleton, ErrorMessage, StatCard
│   ├── context/              # PicksContext.jsx — centralized state + localStorage persistence
│   ├── pages/                # Home.jsx, MyPicks.jsx, Insights.jsx
│   ├── routes/                # AppRoutes.jsx — route definitions
│   ├── services/              # api.js — Axios data fetching + error handling
│   ├── styles/                # index.css, App.css
│   ├── tests/                 # Jest + RTL test suites
│   ├── App.js
│   ├── index.js
│   └── setupTests.js
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app

```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000).

### 3. Run the tests

```bash
npm test
```

This runs all 22 tests once in watch mode. For a single CI-style run:

```bash
npm run test:ci
```

### 4. Build for production

```bash
npm run build
```

Outputs an optimized build to the `build/` folder.

## How It Works

- **Data fetching**: `src/services/api.js` uses Axios to fetch `desserts.json`
  (served from `public/`), simulating a real API call with latency and
  normalized error handling (server errors, network errors, malformed responses).
- **State management**: `PicksProvider` wraps the whole app in `App.js`. Any
  component can call `usePicks()` to read/toggle picks, and the underlying
  `useReducer` keeps everything consistent while `localStorage` sync happens
  automatically via a `useEffect`.
- **Insights**: computed with `useMemo` inside `PicksContext`, so the dashboard
  updates instantly whenever picks change, without any extra fetches.

## Notes for Submission

- No backend server is required — the catalog data is served as a static JSON
  file and fetched via Axios to demonstrate real-world async data handling.
- If you want to swap in a real backend later, just point `services/api.js`'s
  `baseURL` at your API and everything else (loading states, error handling,
  UI) will keep working unchanged.
