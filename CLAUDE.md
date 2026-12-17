# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

pnpm workspace (`pnpm-workspace.yaml` → `apps/*`), with two independent apps and no shared packages yet:

- `apps/api` — NestJS 12 HTTP API, ESM (`"type": "module"`). Has its own `CLAUDE.md`, which imports `apps/api/AGENTS.md` with Nest-specific guidance and the Observe telemetry rules. Read it before working in the API.
- `apps/web` — React 19 + Vite 8 + TypeScript frontend with React Router. Its `README.md` is still the Vite template's default.

The two apps don't import each other, and nothing wires them together yet (no proxy, no shared types, no API base URL in the web app).

## Commands

Run from the repo root. Root scripts delegate to the workspace with `pnpm --filter`.

```bash
pnpm install                 # install all workspace deps (pnpm 10.25, see packageManager)

pnpm dev                     # run api and web dev servers in parallel (pnpm -r --parallel dev)
pnpm api:dev                 # Nest in watch mode (nest start --watch), default port 3000 (PORT env overrides)
pnpm web:dev                 # Vite dev server

pnpm api:build               # nest build → apps/api/dist
pnpm web:build               # tsc -b && vite build → apps/web/dist
pnpm api:lint                # oxlint --type-aware src/ test/
pnpm web:lint                # oxlint (web has no type-aware config)
pnpm api:format              # prettier --write on api src/ and test/

pnpm api:test                # unit tests: vitest run (include: **/*.spec.ts)
pnpm api:test:e2e            # e2e tests: vitest run --config vitest.config.e2e.ts (include: **/*.e2e-spec.ts)

pnpm web:test                # web tests: vitest run (include: src/**/*.test.{ts,tsx}, jsdom)
```

Running a single test (run inside `apps/api`, or use `pnpm --filter api exec ...` from the root):

```bash
pnpm --filter api exec vitest run src/app.controller.spec.ts          # one file
pnpm --filter api exec vitest run -t "getHello"                       # by test name
pnpm --filter api exec vitest run --config vitest.config.e2e.ts test/app.e2e-spec.ts   # one e2e file
```

Notes:

- `web:build` runs `tsc -b && vite build`, so it is also the type check for the web app.
- Web tests run in jsdom. `src/test/setup.ts` loads the jest-dom matchers and unmounts components after each test.
- `dist/` folders are gitignored build output; don't edit them.
- Vitest uses `resolve.tsconfigPaths`, so tsconfig path aliases work in tests.

## Architecture notes

- **API bootstrap:** `apps/api/src/main.ts` creates the app from `AppModule` and listens on `process.env.PORT ?? 3000`. `AppModule` (`app.module.ts`) is the single root module; new feature modules get imported there.
- **Telemetry:** the API is meant to report to NestJS Observe, configured through `ObserveModule` in `app.module.ts` once `OBSERVE_APP_KEY` / `OBSERVE_APP_SECRET` exist in `.env`. The repo currently has no `.env` and no `ObserveModule` import; check before assuming telemetry is live. See `apps/api/AGENTS.md` for the linking procedure.
- **Web entry:** `apps/web/src/main.tsx` mounts a `RouterProvider` with the router from `src/router.tsx` (`/` and unknown paths redirect to `/login`; `/signup` is a placeholder on the shared `AuthTemplate`).
- **Module system:** both apps are ESM. Relative imports in the API use a `.js` extension (e.g. `./app.module.js`) even though the source is `.ts`.

## Frontend (apps/web)

- **Atomic Design:** organize components into `src/components/atoms`, `molecules`, `organisms` and `templates`, and compose pages in `src/pages` from templates. Dependencies point one way: atoms ← molecules ← organisms ← templates ← pages. A component only imports from levels below it.
- **Routing:** `react-router` v7 (v8 needs Node >=22.22). Route paths are always in English (`/login`, `/signup`, `/forgot-password`), even though UI copy is in Portuguese.
- **Styling:** use Tailwind CSS for all components. Design tokens (Prompt font, `page`/`surface`/`accent`/`input`/`text`/`decor` colors) live in the `@theme` block of `src/index.css`; add new tokens there instead of hardcoding hex values. The Prompt font is loaded from Google Fonts in `index.html`.
- **Auth pages:** `templates/AuthTemplate` is the shared login/signup layout (banner, title, subtitle, children). `organisms/SocialLogin` and `molecules/AuthSwitchPrompt` are meant to be reused by the signup page.
- **Tailwind dev cache:** a running `pnpm web:dev` may keep serving CSS compiled before new component folders existed, so their utility classes are missing and the page looks unstyled. `touch src/index.css` (or restart Vite) forces a rescan; `web:build` is unaffected.
- **Tests that render links** need a router: wrap in `MemoryRouter` or use `createMemoryRouter`.
- **Tests:** every component needs at least one test covering its essential usage (rendering plus its main interaction or props). Use Vitest with React Testing Library and `@testing-library/user-event` for interactions. Put tests next to the component as `Component.test.tsx`.

## Backend REST (apps/api)

Design every HTTP endpoint to follow REST principles:

- **Resources, not actions:** URLs name resources with plural nouns (`/users/{id}`), never verbs (`/getUser`, `/createOrder`). Use nested paths only for true ownership, and keep nesting shallow.
- **Method semantics:** `GET` is safe and has no side effects; `PUT` replaces the whole resource and is idempotent; `PATCH` changes part of it; `DELETE` is idempotent; `POST` creates a resource or runs a non-idempotent operation.
- **Statelessness:** each request carries everything the server needs. No server-side session state for request handling.
- **Status codes:** use them precisely. `200` for reads and updates with a body, `201` with a `Location` header on creation, `204` with no body on delete, `400` for malformed input, `401` unauthenticated, `403` forbidden, `404` not found, `409` conflict, `422` for semantically invalid input.
- **Errors:** return one consistent error body across the API, following RFC 9457 (Problem Details for HTTP APIs).
- **Collections:** support filtering, sorting and pagination through query parameters (e.g. `?status=open&sort=-createdAt&limit=20&cursor=...`), not through separate endpoints.
- **Hypermedia:** include links to related resources and allowed next actions in representations, so clients can navigate without hardcoded URLs (HATEOAS).
- **Versioning:** version the API explicitly from the start (e.g. `/v1/...`), and don't break existing representations within a version.

## Git (both apps)

- Use **Conventional Commits**: `<type>(<scope>): <description>`, with scope `api` or `web`. Omit the scope for changes that span the repo or touch only root config.
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Write the description in the imperative mood, lowercase, with no trailing period (e.g. `feat(api): add GET /v1/users with cursor pagination`).
- Mark breaking changes with `!` after the type/scope or with a `BREAKING CHANGE:` footer.

## Plans

- When a plan is defined for any work (a feature, page or refactor), save it as a Markdown file in `plans/` at the repository root. Create the folder if it does not exist, e.g. `plans/login-page.md`.
- Always write plans in English, even when the conversation is in another language.
- Keep the plan's scope: context, decisions, setup, critical files, verification and next steps.

## Current state

- The uncommitted changes add a root `dev` script and an `apps/api` `dev` script (`nest start --watch`); the root `dev` runs both apps in parallel.
- The login page is implemented (`src/pages/LoginPage`); its submit and social handlers only log, with TODOs, until the API has auth.
- Web tooling is installed: Tailwind CSS v4 (`@tailwindcss/vite` plugin in `vite.config.ts`, `@import "tailwindcss"` at the top of `src/index.css`) and Vitest + jsdom + React Testing Library. Tests are configured in `apps/web/vite.config.ts`.
- `jsdom` is pinned to v26. v31 requires Node `^22.22.2` or newer, and the local Node is 22.13.1. Don't upgrade jsdom past v26 unless Node is upgraded too.
- `@testing-library/jest-dom` is pinned to v6 because v8 needs `vitest >=5`.
- There is no CI config, no database, and no shared API client yet.
