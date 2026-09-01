# Techmi Vyapti — Agent Guidelines

## Project Overview
TeCMi™ Vyapti is a large-scale enterprise management suite being rebuilt as a React SPA.
It replaces a legacy ASP.NET WebForms application and connects to the same backend (ASP.NET Web API + SQL Server).

**Modules:**
1. System Configuration
2. HQ Operations
3. Vendor Management System
4. Warehouse Management System
5. Store Operations
6. Reports & Analytics

## Tech Stack
- **Frontend:** React (Vite) with vanilla CSS
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **State:** React Context + hooks (Zustand if needed later)
- **API Client:** Axios (when backend is connected)
- **Forms:** React Hook Form (when needed)
- **Charts:** Recharts (when needed)
- **Animations:** Framer Motion (when needed), CSS animations for micro-interactions

## Architecture

### Folder Structure (Feature-Based)
```
src/
├── assets/           # Static assets (logo, images, fonts)
├── components/       # Shared/reusable components
├── pages/            # Route-level page components
├── features/         # Feature modules (self-contained)
│   ├── system-config/
│   ├── hq-operations/
│   ├── vendor-management/
│   ├── warehouse-management/
│   ├── store-operations/
│   └── reports-analytics/
├── hooks/            # Custom React hooks
├── utils/            # Utility/helper functions
├── services/         # API service layer (Axios instances)
├── context/          # React Context providers
├── App.jsx
├── App.css
├── index.css         # Design system / CSS custom properties
└── main.jsx
```

### Feature Module Structure
Each feature module under `src/features/<module>/` should follow:
```
<module>/
├── components/       # Module-specific components
├── pages/            # Module-specific pages
├── hooks/            # Module-specific hooks
├── services/         # Module-specific API calls
├── utils/            # Module-specific utilities
└── index.js          # Public API (re-exports)
```

## Coding Conventions

### JavaScript / React
- Use **functional components** with hooks exclusively. No class components.
- Use **named exports** for components. Default exports only for pages.
- Prefix custom hooks with `use` (e.g., `useAuth`, `useDashboard`).
- Destructure props in function signature.
- Keep components focused — if a component exceeds ~150 lines, split it.
- Use `const` by default, `let` when reassignment is needed. Never `var`.

### CSS
- Use **vanilla CSS** with CSS custom properties (variables) for theming.
- All design tokens live in `src/index.css` under `:root`.
- Component styles live in a co-located `.css` file (e.g., `Button.css` next to `Button.jsx`).
- Use **BEM-like naming**: `.module-card`, `.module-card__icon`, `.module-card--active`.
- No inline styles except for truly dynamic values (e.g., computed positions).
- Prefer CSS animations over JS-driven animations for performance.

### Naming
- **Files:** PascalCase for components (`LandingPage.jsx`), camelCase for utils/hooks (`useAuth.js`).
- **CSS classes:** kebab-case with BEM (`landing-page__card`, `module-card--hover`).
- **Variables:** camelCase for JS, `--kebab-case` for CSS custom properties.
- **Folders:** kebab-case (`system-config/`, `hq-operations/`).

### Git Workflow
- Commit messages: `type(scope): description` (e.g., `feat(landing): add module card grid`)
- Types: `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`
- Keep commits atomic — one logical change per commit.

## Design Principles
1. **Premium SaaS aesthetic** — clean, minimal, inspired by Notion/Linear/Stripe Dashboard.
2. **Light theme** — clean whites, subtle grays, deep blue/indigo accents.
3. **Micro-animations** — subtle hover effects, entrance animations, transitions.
4. **Responsive** — desktop-first but must work on tablets.
5. **Accessible** — proper ARIA labels, keyboard navigation, sufficient contrast.
6. **Performance** — lazy-load feature modules, minimize bundle size.
7. **Strict App-Like Layouts** — The main landing/dashboard page MUST follow a strict 3x2 uniform grid.
8. **No Scrolling Policy** — The main dashboard must fit entirely within 100vh without scrolling. Optimize vertical space by relying on icons and titles over long descriptive text.

## API Integration (Future)
- Base URL will point to the existing ASP.NET backend.
- Use Axios interceptors for auth tokens and error handling.
- Stored procedures drive most dashboard/report data (SP_NEW_DASHBOARD, SP_NEW_REPORT).
- Summary data comes as OUTPUT parameters, not result sets.
