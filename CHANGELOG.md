# Decision log — Mini-shop (Task 3)

## 2026-12-25

- **State Library:** Chose Zustand over Redux Toolkit following the KISS principle for a compact Mini-shop, avoiding boilerplate and provider wrappers while getting selector-based partial subscriptions, built-in `persist` middleware for `localStorage`, and a natural pairing with TanStack Query in Task 4.
- **Data Source:** Chose local `products.json` over FakeStore API to keep the catalog instant, deterministic, and independent of external API availability or rate limits during tests and deployment, keeping the focus on client state management.
