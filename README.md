# ABHEEPAY — Business Portal (Frontend)

Premium fintech dashboard frontend for ABHEEPAY. React 19 + Vite + Tailwind CSS v4.
Built phase by phase — see project spec for the full roadmap.

## Stack
React 19 · Vite · Tailwind CSS v4 · React Router v7 · Axios · Framer Motion ·
Recharts · Lucide React · React Hook Form · Zod

## Getting started
```bash
npm install
npm run dev
```

## Structure
```
src/
  assets/       static images/icons
  components/
    common/     Button, Modal, StatCard, ChartCard, TransactionTable, ...
    layout/     Sidebar, Navbar
  layouts/      DashboardLayout (wraps role dashboards)
  pages/        auth/, super-admin/, franchise/, merchant/, misc/
  context/      AuthContext (role + permissions)
  services/     api.js (Axios instance) + per-feature service modules
  routes/       AppRoutes.jsx, ProtectedRoute.jsx (RBAC route guard)
  data/         mock data / constants until backend is live
  utils/        formatting + helper functions
```

## Status
✅ Phase 1 — Project setup, Tailwind theme, folder structure, routing skeleton
✅ Phase 2 — Login page + Auth/RBAC context
✅ Phase 3 — Reusable UI components (Sidebar, Navbar, StatCard, ChartCard, ...)
✅ Phase 4 — Super Admin dashboard
✅ Phase 5 — Franchise dashboard
✅ Phase 6 — Merchant dashboard
✅ Phase 7 — Responsive design & animations (mobile sidebar drawer, entrance animations, reduced-motion support)
✅ Phase 8 — Bundle size optimization (route-level code splitting + vendor chunking)
✅ Phase 9 — Further size reduction (gzip + Brotli pre-compression, dead CSS/font trim)

All planned phases (1 login + 3 dashboards, per project scope) are complete.
Delete the dev-only `src/pages/misc/ComponentPreviewPage.jsx` and its route
in `routes/AppRoutes.jsx` whenever you're ready to hand this off.
