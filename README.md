# Cards & Transactions

This repository contains my solution to the frontend test assignment described in [`docs/assignment.md`](docs/assignment.md).

## Run

```bash
yarn
yarn dev
```

Additional commands:

```bash
yarn test
yarn lint
yarn build
```

## Key Decisions

* Typed API helper for fetching cards and their transactions is isolated in `src/api/httpDataApi.ts`.
* MSW is the mock API layer to keep development and tests close to a real client-server flow.
* TanStack Query handles server state for cards and transactions, keeping async logic out of presentational components.
* Selected card and amount filter are stored in the URL via `nuqs`, so the state survives reloads and can be shared.
* UI and domain logic are separated: focused UI components handle rendering, while filtering and parsing stay in reusable hooks.
* Accessibility was treated as a product concern: semantic structure and keyboard access are baseline requirements.
* Testing received extra attention because of the domain: filtering, state transitions, and user interactions deserved stronger coverage even in a small assignment.
* No global state library was added because the current scope does not justify Redux/Zustand-level complexity.

## Trade-offs

* TanStack Query and MSW add setup overhead, but in return provide a clean server-state boundary: caching and predictable refetching (TanStack Query) plus reusable network-level API mocks for development and tests (MSW).
* Additional libraries increase bundle size, but the trade-off felt acceptable for clearer data-fetching and mocking boundaries, faster development, and fewer implementation errors.
* URL-synced state is more complex than local component state, but improves persistence and shareability.
* Repository tooling is intentionally minimal: I added a lightweight ESLint setup to catch obvious issues, while Prettier, Husky, and stricter automation were left for the future as current scope doesn't justify that.

## Testing strategy

* Tests are layered by scope to keep feedback fast: unit for pure logic, component for UI behavior, and integration for the main app flow.
* Unit tests focus on small pure logic, especially amount parsing and transaction filtering helpers.
* Component tests validate card selection, filtering, and keyboard/mouse interactions.
* Integration tests cover the `App` flow with realistic mocked HTTP responses, including key loading and error states.
* MSW lets us reuse request handlers across tests, so we mock HTTP once at the boundary and avoid mocking hooks or TanStack Query internals.
* If the app grows further, add a small set of Playwright e2e smoke tests for critical flows across multiple browsers and a few key viewport sizes.

## What I Would Improve With More Time

### High Priority

* Move transaction filtering and pagination to the backend (for example via query parameters) to better handle larger histories and support pagination or incremental loading.
* Add CI/CD quality gates for tests, linting, build validation, and coverage checks.
* Make mock usage configurable via environment variables.
* Introduce routing once the app grows beyond a single focused screen (or even before that).

### Medium Priority

* Refine the visual design further.
* Improve the UX for users with many cards with a more scalable list pattern.
* Strengthen repository tooling further with pre-commit hooks, Prettier, unused dependency checks, and a stricter ESLint setup.

### Lower Priority / Product Extensions

* Improve loading states with better skeletons and clearer async feedback.
* Add dark theme support.
* Introduce mock data generation to support richer test scenarios (through Faker, for example).
* Add import aliases.
