# StudySync

A learning companion web app that auto-syncs Google Drive study materials, organizes them with SQLite, and provides AI-powered study tools using GraphRAG.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **UI:** shadcn/ui (new-york style) + Tailwind CSS v4
- **Database:** SQLite via better-sqlite3 + Drizzle ORM (coming Phase 3)
- **Testing:** Playwright (coming Phase 4)

## Project Structure

```
src/
  app/           # Next.js App Router pages and layouts
    api/         # API route handlers
  components/    # React components
    ui/          # shadcn/ui components (auto-generated, do not edit)
  lib/           # Utility functions and shared code
  db/            # Database schema and queries (Phase 3)
tests/
  e2e/           # Playwright E2E tests (Phase 4)
docs/
  plans/         # Design docs and implementation plans
```

## Conventions

- Use conventional commits: `feat:`, `fix:`, `test:`, `docs:`, `ci:`
- All components use TypeScript with explicit prop types
- Use `cn()` from `@/lib/utils` for conditional class names
- Prefer shadcn/ui components over custom UI elements
- Use `@/` import alias for all project imports
- CSS-first Tailwind v4 configuration (no tailwind.config.ts)

## Commands

- `npm run dev` — Start dev server with Turbopack
- `npm run build` — Production build
- `npm run lint` — Run ESLint
