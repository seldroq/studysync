# Phase 1: Foundations — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Scaffold the StudySync project, set up the development environment, build a landing page, and push everything to GitHub — learning Git, GitHub, and Claude Code along the way.

**Architecture:** Next.js 15 App Router with TypeScript, Tailwind CSS v4, and shadcn/ui. The project uses `src/` directory structure for clean organization. All configuration is CSS-first (Tailwind v4 — no `tailwind.config.ts`).

**Tech Stack:** Next.js 15, TypeScript (strict), Tailwind CSS v4, shadcn/ui (new-york style), npm

---

### Task 1: Scaffold Next.js Project

**Files:**
- Create: entire project scaffold via `create-next-app`

**Step 1: Create the Next.js project**

Run from `/home/user/vibes`:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --turbopack --src-dir --import-alias "@/*" --use-npm --yes
```

Notes:
- `.` creates in the current directory (which already has our `docs/` folder and `.git`)
- `--src-dir` puts code inside `src/` for clean separation
- `--yes` skips all prompts
- `--use-npm` ensures consistent package manager

Expected: Project files created. `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css` exist.

**Step 2: Verify the dev server starts**

```bash
npm run dev
```

Expected: Server starts on `http://localhost:3000`. Press Ctrl+C to stop.

**Step 3: Commit the scaffold**

```bash
git add -A
git commit -m "feat: scaffold Next.js 15 project with TypeScript and Tailwind"
```

---

### Task 2: Initialize shadcn/ui

**Files:**
- Create: `components.json`, `src/lib/utils.ts`
- Modify: `src/app/globals.css` (shadcn adds CSS variables)

**Step 1: Initialize shadcn/ui**

```bash
npx shadcn@latest init -y
```

This uses defaults: new-york style, neutral base color, CSS variables enabled.

Expected: `components.json` created at project root. `src/lib/utils.ts` created with `cn()` helper. `src/app/globals.css` updated with theme CSS variables.

**Step 2: Add initial UI components we'll need for the landing page**

```bash
npx shadcn@latest add button card
```

Expected: `src/components/ui/button.tsx` and `src/components/ui/card.tsx` created.

**Step 3: Verify dev server still works**

```bash
npm run dev
```

Expected: Server starts without errors. Press Ctrl+C to stop.

**Step 4: Commit shadcn/ui setup**

```bash
git add -A
git commit -m "feat: initialize shadcn/ui with button and card components"
```

---

### Task 3: Create CLAUDE.md

**Files:**
- Create: `CLAUDE.md` at project root

**Step 1: Create the CLAUDE.md file**

Create `/home/user/vibes/CLAUDE.md`:

```markdown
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
```

**Step 2: Commit CLAUDE.md**

```bash
git add CLAUDE.md
git commit -m "docs: add CLAUDE.md with project standards and conventions"
```

---

### Task 4: Set Up Project Directory Structure

**Files:**
- Create: `src/components/.gitkeep`
- Create: `src/app/api/.gitkeep`
- Create: `tests/e2e/.gitkeep`

**Step 1: Create the directory structure**

```bash
mkdir -p src/components src/app/api tests/e2e
touch src/components/.gitkeep src/app/api/.gitkeep tests/e2e/.gitkeep
```

**Step 2: Commit the structure**

```bash
git add -A
git commit -m "chore: set up project directory structure"
```

---

### Task 5: Build the Landing Page

**Files:**
- Modify: `src/app/page.tsx` (replace default Next.js page)
- Modify: `src/app/layout.tsx` (update metadata)
- Modify: `src/app/globals.css` (add any custom styles)

**Step 1: Update layout metadata**

Modify `src/app/layout.tsx` — update the metadata export:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudySync — Your Learning Companion",
  description:
    "Auto-sync your Google Drive study materials, organize with smart tracking, and learn with AI-powered study tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

**Step 2: Build the landing page**

Replace `src/app/page.tsx` with a landing page that showcases what StudySync will do. The page should:

- Have a hero section with the app name and tagline
- Show the 4 core features as cards (Drive Sync, Organization, AI Study Tools, Progress Tracking)
- Show the 8 learning phases as a roadmap
- Include a "Get Started" CTA
- Be fully responsive (mobile-first)
- Use shadcn/ui Button and Card components
- Use Lucide icons

> **Note:** Use the `frontend-design` skill when implementing this step to ensure high-quality, distinctive UI design. The page should NOT look like generic AI output.

**Step 3: Verify the landing page**

```bash
npm run dev
```

Visit `http://localhost:3000`. Verify:
- Page renders with StudySync branding
- Feature cards display correctly
- Page is responsive (resize browser to check mobile)
- No console errors

**Step 4: Run linting**

```bash
npm run lint
```

Expected: No errors.

**Step 5: Run build**

```bash
npm run build
```

Expected: Build succeeds with no errors.

**Step 6: Commit the landing page**

```bash
git add src/app/page.tsx src/app/layout.tsx src/app/globals.css
git commit -m "feat: build StudySync landing page with feature cards and roadmap"
```

---

### Task 6: Create GitHub Repository and Push

**Files:**
- Create: `.github/workflows/` (placeholder for future CI)

**Step 1: Rename branch to main**

```bash
git branch -m master main
```

**Step 2: Create the GitHub repository**

```bash
gh repo create studysync --public --source=. --description "Learning companion app — auto-sync Google Drive, organize with SQLite, study with AI-powered GraphRAG tools"
```

Note: This creates the repo on GitHub AND sets the remote origin.

**Step 3: Push to GitHub**

```bash
git push -u origin main
```

Expected: All commits pushed. Repo visible at `https://github.com/Seldroq/studysync`.

**Step 4: Verify on GitHub**

```bash
gh repo view --web
```

Expected: Browser opens showing the StudySync repo with all committed files.

**Step 5: Commit confirmation**

No commit needed — this task is about pushing existing commits.

---

### Task 7: Create Your First PR (Practice the PR Workflow)

**Step 1: Create a feature branch**

```bash
git checkout -b feat/add-readme
```

**Step 2: Create a README.md**

Create `/home/user/vibes/README.md`:

```markdown
# StudySync

Your AI-powered learning companion. Auto-sync Google Drive study materials, organize your learning with SQLite, and study smarter with GraphRAG-powered tools.

## What I'm Learning

This project is a hands-on learning journey through modern development technologies:

| Phase | Technologies | Status |
|-------|-------------|--------|
| 1. Foundations | Git, GitHub, Claude Code | In Progress |
| 2. UI & Components | React, Tailwind, shadcn/ui | Upcoming |
| 3. Data Layer | SQLite, Drizzle ORM | Upcoming |
| 4. Testing | Playwright, E2E testing | Upcoming |
| 5. CI/CD Pipeline | GitHub Actions | Upcoming |
| 6. Claude Code Cloud | Claude Code Action | Upcoming |
| 7. Google Drive Sync | OAuth, APIs | Upcoming |
| 8. AI Study Tools | Claude API, GraphRAG | Upcoming |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS v4
- shadcn/ui
```

**Step 3: Commit and push the branch**

```bash
git add README.md
git commit -m "docs: add README with learning roadmap"
git push -u origin feat/add-readme
```

**Step 4: Create a Pull Request**

```bash
gh pr create --title "docs: add README with learning roadmap" --body "## Summary
- Adds project README with tech stack overview
- Includes learning phase roadmap with progress tracking
- Getting started instructions

## What I Learned
- Creating branches with \`git checkout -b\`
- Pushing branches to remote with \`git push -u origin\`
- Creating PRs with \`gh pr create\`

🤖 Generated with [Claude Code](https://claude.com/claude-code)"
```

**Step 5: Merge the PR**

```bash
gh pr merge --squash --delete-branch
```

**Step 6: Update local main**

```bash
git checkout main
git pull
```

---

## Phase 1 Complete Checklist

After all tasks, verify:
- [ ] Next.js 15 project runs locally (`npm run dev`)
- [ ] shadcn/ui initialized with button and card components
- [ ] CLAUDE.md exists with project conventions
- [ ] Landing page renders with StudySync branding
- [ ] `npm run build` succeeds
- [ ] `npm run lint` passes
- [ ] GitHub repo exists and is public
- [ ] At least one PR was created, reviewed, and merged
- [ ] You understand: `git add`, `git commit`, `git push`, `git checkout -b`, `gh pr create`
