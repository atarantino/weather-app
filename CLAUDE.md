# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `pnpm dev` (runs on port 3000)
- **Build:** `pnpm build`
- **Test:** `pnpm test` (vitest)
- **Lint:** `pnpm lint` (eslint with TanStack config)
- **Format check:** `pnpm format` (prettier)
- **Fix lint + format:** `pnpm check`

## Architecture

This is a **TanStack Start** (React SSR framework) app using:

- **TanStack Router** with file-based routing (`src/routes/`)
- **TanStack Query** for data fetching, integrated via `src/integrations/tanstack-query/`
- **Tailwind CSS v4** with `@tailwindcss/vite` plugin
- **shadcn/ui** (new-york style, non-RSC) for UI components — configured in `components.json`
- **Vite 7** as the build tool
- **Netlify** as the deployment target (`@netlify/vite-plugin-tanstack-start`)

## Key Conventions

- **Package manager:** pnpm
- **Path aliases:** `#/*` and `@/*` both map to `./src/*`
- **Route tree:** `src/routeTree.gen.ts` is auto-generated — do not edit manually
- **Router context:** includes `QueryClient` (see `MyRouterContext` in `__root.tsx`)
- **Prettier:** no semicolons, single quotes, trailing commas
- **Styling:** uses CSS custom properties defined in `src/styles.css` (e.g., `--sea-ink`, `--lagoon-deep`)
- **Theme:** light/dark/auto with localStorage persistence, inline script in root to prevent flash
