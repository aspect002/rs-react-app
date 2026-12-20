# Decision log — Character Catalog (Task 2)

## 2026-12-17

### Decisions

- **Router:** Chose React Router over TanStack Router because it is easier to set up, uses familiar JSX syntax, and matches the course docs.

- **Router Mode:** Chose Declarative Mode (`BrowserRouter`) over Data Mode to manage API fetching with `useEffect` and keep unit tests simple with `MemoryRouter`.

- **URL Schema:** Chose `/` -> `/characters?page=1` (keeping `page` always in the URL), `/characters?page=1&search=...`, and nested `/characters/:id?page=...&search=...` rendered inside `<Outlet />` (with `useParams` reading `:id` and `useSearchParams` keeping `page` and `search`) over putting `id` in query params or `page` in path segments so the list stays mounted and filters remain in the URL; `/about` and `*` handle static info and 404 (implemented routing skeleton with `BrowserRouter`, `Layout`, and page placeholders).
