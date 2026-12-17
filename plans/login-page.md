# Login Page (apps/web)

Status: implemented. Pending: visual sign-off in the user's browser.

## Context

`apps/web` was still the unmodified Vite template. The goal is a login page that matches the approved layout: a dark card with the main banner on the left, the form on the right, GitHub/Gmail social login, a link to sign up, and decorative chain links in the background.

The signup page will reuse the same base layout, with its own banner (`banner-signup.png`) and its own form. The layout, the social login block and the "switch page" prompt are therefore built as reusable pieces now.

## Decisions

- **Routing:** React Router v7 (`createBrowserRouter`). v8 requires Node >= 22.22, and the local Node is 22.13.1.
- **Route names in English:** `/login`, `/signup`, `/forgot-password`. UI copy stays in Portuguese.
- **Form submit:** `LoginForm` calls `onSubmit({ login, password, remember })`. No API integration yet, because the API has no auth.
- **Font:** Prompt, loaded from Google Fonts in `index.html`.
- **Template cleanup:** removed `App.tsx`, `App.css`, `src/assets/` and `public/icons.svg`. `index.css` keeps only Tailwind and the project theme tokens, because the legacy starter styles constrained `#root` to 1126px.

## Setup

- `pnpm --filter web add react-router@^7`.
- `index.html`: `lang="pt-BR"`, title "Code Connect", Prompt font link with preconnect.
- `src/index.css`: `@import "tailwindcss"`, then an `@theme` block with `--font-sans` and the colors `page`, `surface`, `accent`, `input`, `text`, `decor`.
- `src/main.tsx`: renders `RouterProvider` with the router from `src/router.tsx`.

## Routes (`src/router.tsx`)

- `/` redirects to `/login`.
- `/login` renders `LoginPage`.
- `/signup` renders `SignupPage` (placeholder on `AuthTemplate`).
- `*` redirects to `/login`.

## Components (Atomic Design)

Each component has a `Component.test.tsx` next to it and an `index.ts` barrel.

- **atoms:** `Button`, `Input`, `Label`, `Checkbox`, `TextLink` (wraps react-router `Link`), `Divider`, `ChainLinkDecoration` (decorative SVG), `icons/` (`ArrowRightIcon`, `ClipboardIcon`).
- **molecules:** `FormField` (label + input, `useId`), `SocialLoginButton`, `AuthSwitchPrompt`.
- **organisms:** `LoginForm` (reads values with `FormData`, `required` fields), `SocialLogin` (divider + Github/Gmail, `onSelect(provider)`).
- **templates:** `AuthTemplate` (page background, two chain-link decorations, card, banner, title, subtitle, `children` slot). Shared by login and signup.
- **pages:** `LoginPage` and `SignupPage`. Handlers only log, with TODOs.

Dependency direction: atoms <- molecules <- organisms <- templates <- pages.

## Deviations made during implementation

- **Checkbox:** the native checkbox was white and did not match the layout. It is now a custom box with a green border and a check icon (`peer-checked`).
- **ChainLinkDecoration:** the original artwork was not in the repo, so this is a hand-drawn SVG approximation. Replace it if the original SVG becomes available.
- **Tailwind dev cache:** a running `pnpm web:dev` kept serving CSS compiled before the component folders existed, so the page rendered unstyled. `touch src/index.css` forces a rescan. Recorded in `CLAUDE.md`.
- **Vertical position:** the card is centered vertically. The mockup places it slightly higher. Not changed yet.

## Verification

- `pnpm web:test`: 16 files, 21 tests passing.
- `pnpm web:build`: type check and build pass.
- `pnpm web:lint`: passes.
- Visual check: headless Chrome screenshot of `http://localhost:5173/login`, compared with the approved layout.

## Next steps

- Signup: define the form fields (the user said they differ from login), then build `SignupForm` in `organisms` and replace the placeholder in `SignupPage`.
- `/forgot-password`: currently falls through to `/login`.
- Wire submit and social login to the API once auth exists.
