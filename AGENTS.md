# Repository Guidelines

## Project Structure & Module Organization
`src/pages` holds the public-facing Astro routes; keep new pages lean and pull shared UI into `src/layouts`. Cross-cutting components, fonts, and inlined media belong in `src/assets`, while immutable exports (favicons, sitemap) live under `public`. Tailwind configuration sits in `tailwind.config.mjs`, and shared scripts reside in `scripts/`. Mirror existing folder patterns so imports stay tree-shakeable.

## Build, Test, and Development Commands
Use Node 20 (`nvm use`) and install dependencies with `npm ci` for reproducible builds. `npm run dev` starts Astro on port 4321, and `npm run build` emits the production bundle to `dist/`. Validate production output locally with `npm run preview` (port 5002). Run `npm run format` before committing to apply the Prettier + Astro plugin rules, and call `npx astro check` for a quick static analysis before submitting.

## Coding Style & Naming Conventions
Prettier enforces two-space indentation, trailing commas where valid, and double quotes in Astro frontmatter. Follow the existing naming: pages and layouts in PascalCase (e.g., `Layout.astro`), utility scripts in kebab-case, and Tailwind utility groupings that read left-to-right from layout to decoration. Keep inline scripts minimal and wrap new client-side logic in `<script is:inline>` only when hydration is unnecessary.

## Testing Guidelines
No automated test suite yet; lean on `npx astro check` for type and accessibility hints, and preview changes in multiple breakpoints before opening a PR. For new automated coverage, colocate component tests with the relevant feature module and document any added tooling in README.md so future contributors can reproduce results.

## Commit & Pull Request Guidelines
Match the current history: concise, present-tense commit subjects describing the outcome (e.g., “Polish hero CTA spacing”). Each PR should include a clear summary, screenshots or recordings for visual updates, and links to any tracked work. Confirm `npm run build` passes before requesting review, and note any manual QA performed in the PR description.

## Agent Workflow Tips
Run `scripts/dev-session` after `npm ci`; only the dev pane starts automatically. Export `TEST_CMD`, `LINT_CMD`, or `LOGS_CMD` before running the script when you add dedicated watchers so each pane runs the tooling you expect instead of dropping into a shell.

## Content & Asset Notes
Prefer `.webp` imagery and optimize assets before adding them to `public/`. Reuse the branded Tailwind tokens (`brand-dark`, `brand-yellow`) for consistent theming, and document new color or spacing utilities in `tailwind.config.mjs` comments when introduced.
