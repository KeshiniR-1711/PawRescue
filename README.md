# PawRescue

Frontend application for the PawRescue animal rescue and adoption platform.

## Tech Stack

- React 19 + Vite (JavaScript)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7 (`react-router-dom`)

## Project Structure

```text
src/
├── assets/          # Static assets
├── components/
│   ├── common/      # Reusable UI primitives
│   └── layout/      # Shared layout shell (Navbar, Footer, MainLayout)
├── features/
│   └── rescue/      # Rescue feature module (components, hooks, pages, services)
├── hooks/           # Shared custom React hooks
├── pages/           # Top-level pages (HomePage, NotFoundPage)
├── routes/          # Application route definitions (AppRoutes)
├── services/        # Shared API client and service helpers
└── utils/           # Utility functions
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint checks
