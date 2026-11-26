# SportSync — React Dashboard

This project follows the same basic React component structure as the uploaded Pulsework example, adapted to the sports teammate-finder project.

## Components and pages

- `App.jsx` — main SPA, state and page composition
- `components/Navbar.jsx` — top navigation and search
- `components/Sidebar.jsx` — dashboard menu
- `components/Footer.jsx` — footer
- `components/TaskCard.jsx` — reusable sports-game card (replaces the sample Studentcard)
- `pages/DashBoard.jsx` — dashboard and game listings
- `pages/Login.jsx` — login UI
- `components/ui/` — reusable Button, Card, Input and Label components

## Run

Open a terminal in this `frontend` folder and run:

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Day task concepts

- SPA: React renders the app from one HTML entry point and switches dashboard/login views without page reloads.
- JSX and XSS auto-escaping: values from game forms are displayed as JSX text. The project does not use `dangerouslySetInnerHTML`.
- Tailwind CSS: responsive layout and styling through Tailwind utility classes.
- Shadcn UI: reusable shadcn-style Button, Card, Input and Label primitives, plus `components.json` configuration.
- Component architecture: Navbar, Sidebar, Footer, TaskCard, Dashboard and Login are separate components.
- `useState`: manages navigation, search, sidebar, login, create-game modal and joined games.
- `useEffect`: loads and persists joined games with localStorage.

## Note

This is a frontend demo. Login is a UI demonstration and does not authenticate against a backend. Game data is stored in React state; joined game IDs persist in localStorage.
