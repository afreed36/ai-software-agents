<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Guidelines

## Architecture

- This is a Next.js 16 App Router application using React 19, strict TypeScript, and Tailwind CSS 4.
- Routes and layouts live in `app/`; `app/layout.tsx` is the root layout and `app/page.tsx` is the current `/` route.
- Static assets belong in `public/`. Use the `@/*` path alias for workspace-root imports.
- The application is currently a client-side prototype: navigation and domain data are held in React state inside `app/page.tsx`. There is no backend or persistence yet.
- Extract repeated or substantial UI into components under `app/components/` or an existing app-local grouping as the codebase grows.

## React and Next.js Conventions

- Mark components with interactivity or browser APIs with `"use client"`. Keep layouts and data-fetching components server-side unless client behavior is required.
- Call React hooks only at the top level of components or custom hooks, never inside event-handler functions or conditions.
- In Next.js, prefer file-system routes and layouts over emulating navigation with local state when a feature represents a real route.
- Keep route metadata in `app/layout.tsx` or page-specific metadata exports current; do not retain create-next-app defaults.
- Consult the local Next.js documentation in `node_modules/next/dist/docs/`, especially:
  - `node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`
  - `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md`
  - `node_modules/next/dist/docs/01-app/01-getting-started/05-server-and-client-components.md`

## Styling

- Use Tailwind utility classes consistently; shared theme tokens and imports are configured in `app/globals.css`.
- Preserve responsive behavior through Tailwind variants (`sm:`, `md:`, `xl:`) and avoid inline layout styles unless dynamic values require them.

## Build and Validation

- Install: `npm install`
- Development: `npm run dev`
- Lint: `npm run lint`
- Production build: `npm run build`
- Start production build: `npm start`
- There is currently no test script or test framework; do not claim tests pass unless one is added and executed.
- Run lint and a production build for meaningful UI changes.

## Documentation

- Use `README.md` for setup and basic project usage.
- Use `docs/architecture.svg` for the current high-level system view.
- Keep new detailed documentation in `docs/` and link to it from workspace instructions or the README rather than duplicating it here.
