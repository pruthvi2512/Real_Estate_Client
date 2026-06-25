# Real Estate Platform — Client

Production-ready React application for buyers, sellers, and admins.

## Tech Stack

- **Vite** — Build tool
- **React 19** — UI library
- **React Router DOM** — Client-side routing
- **Redux Toolkit + RTK Query** — State & API layer
- **Tailwind CSS v4** — Styling
- **React Hook Form + Zod** — Forms & validation
- **React Hot Toast** — Notifications

## Getting Started

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Real Estate Platform
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run preview` | Preview production build |
| `npm run lint`  | Run ESLint               |

## Folder Structure

```
src/
├── app/           # Redux store configuration
├── api/           # RTK Query base API
├── assets/        # Static assets
├── components/    # Shared UI & common components
├── features/      # Feature modules (auth, property, buyer, seller, admin)
├── hooks/         # Custom React hooks
├── layouts/       # Route layouts per role
├── pages/         # Public pages
├── routes/        # Route definitions & constants
└── utils/         # Utility functions
```

## Absolute Imports

Use `@/` prefix for imports from `src/`:

```js
import { Button } from '@/components/ui'
import { ROUTES } from '@/routes/routeConstants'
```
