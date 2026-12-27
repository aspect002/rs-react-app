# Decision log — Mini-shop (Task 3)

## 2026-12-25

- **State Library:** Chose Zustand over Redux Toolkit following the KISS principle for a compact Mini-shop, avoiding boilerplate and provider wrappers while getting selector-based partial subscriptions, built-in `persist` middleware for `localStorage`, and a natural pairing with TanStack Query in Task 4.
- **Data Source:** Chose local `products.json` over FakeStore API to keep the catalog instant, deterministic, and independent of external API availability or rate limits during tests and deployment, keeping the focus on client state management.

- **Store Shape & Persistence:** Designed a single `useShopStore` in Zustand holding static `products` (loaded from local `products.json`) and dynamic `cart` items (`{ product, quantity }`) with actions (`addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`). Used Zustand's `persist` middleware with `partialize` so only `cart` is saved to `localStorage` across page reloads, while components subscribe via granular selectors to avoid unnecessary re-renders.

- **Context vs. Store Rationale:** Placed light/dark `theme` in React Context (`ThemeContext`) because theme changes are infrequent and affect the entire UI globally (toggling `data-theme` on `document.documentElement` inside `useEffect`). Kept `cart` and `products` in Zustand because cart updates happen frequently (add/remove/quantity changes) and require selective subscriptions so unrelated UI components do not re-render on every cart update.

## 2026-12-26

- **E2E Scope & Structure:** Covered the core end-to-end user journeys in `e2e/example.spec.ts` using Playwright against the production preview build: adding products to the cart, incrementing item quantity in the flyout summary, verifying cart persistence across route navigation (`/about`) and page reload (`localStorage`), and toggling light/dark theme (`data-theme`).
