# React Conventions — Techmi Vyapti

## Component Rules
1. All components must be functional components using hooks.
2. One component per file. File name must match component name (PascalCase).
3. Co-locate CSS files with their components (`ComponentName.css`).
4. Always destructure props in the function signature.
5. Use `useState`, `useEffect`, `useMemo`, `useCallback` from React — avoid unnecessary re-renders.

## Import Order
Always maintain this import order, separated by blank lines:
1. React and React hooks
2. Third-party libraries (react-router-dom, lucide-react, etc.)
3. Local components
4. Local hooks/utils/services
5. CSS imports (always last)

## Page Components
- Pages are default-exported and live in `src/pages/`.
- Pages compose feature components and shared components.
- Pages should NOT contain complex business logic — delegate to hooks or services.

## Shared Components
- Live in `src/components/`.
- Must be generic and reusable across modules.
- Must accept all styling via props or CSS classes — no hardcoded module-specific styles.

## Feature Components
- Live in `src/features/<module>/components/`.
- Can use shared components but NOT components from other features.
- Feature modules should be self-contained and independently lazy-loadable.

## CSS Rules
- Use BEM naming: `.block`, `.block__element`, `.block--modifier`.
- Reference design tokens from `index.css` via `var(--token-name)`.
- Never use `!important` unless overriding third-party styles.
- Use `rem` for spacing and font sizes, `px` only for borders and shadows.
- Media queries: mobile-first is optional; desktop-first is fine for this enterprise app.

## Accessibility
- All interactive elements must have clear focus styles.
- Use semantic HTML (`<nav>`, `<main>`, `<section>`, `<article>`, `<button>`).
- Images must have `alt` text.
- Clickable divs must have `role="button"` and `tabIndex={0}` with keyboard handlers.
