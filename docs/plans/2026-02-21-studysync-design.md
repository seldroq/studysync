# StudySync — Design Document

## Overview

**StudySync** is a learning companion web app that auto-syncs Google Drive study materials, organizes them with SQLite, and provides AI-powered study tools using GraphRAG. The primary purpose is to **learn modern development technologies** by building a real, useful application.

## Technologies to Learn

| Technology | What You Learn |
|---|---|
| Git & GitHub | Version control, branches, PRs, collaboration |
| Claude Code CLI | AI-assisted local development |
| React + Next.js | Full-stack web framework, components, routing |
| Tailwind CSS + shadcn/ui | Responsive design, component libraries |
| SQLite + Drizzle ORM | Relational databases, schemas, migrations, queries |
| Playwright | End-to-end testing, selectors, assertions, page objects |
| GitHub Actions | CI/CD pipelines, workflows, triggers, secrets, artifacts |
| Claude Code Action | AI in CI/CD, automated PR reviews, `@claude` commands |
| Google Drive API | OAuth, REST APIs, background sync jobs |
| Claude API + GraphRAG | AI integration, RAG patterns, knowledge graphs |

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    StudySync (Next.js)                   │
├──────────────┬──────────────┬───────────────────────────┤
│   Frontend   │  API Routes  │     Background Jobs       │
│  (React +    │  (Next.js    │  (Google Drive sync,      │
│   shadcn/ui  │   handlers)  │   document processing)    │
│   Tailwind)  │              │                           │
├──────────────┴──────────────┴───────────────────────────┤
│                     Data Layer                          │
│  ┌──────────┐  ┌───────────────┐  ┌──────────────────┐ │
│  │  SQLite   │  │  GraphRAG     │  │  Google Drive    │ │
│  │ (progress,│  │ (knowledge    │  │  API (file sync) │ │
│  │  metadata)│  │  graphs from  │  │                  │ │
│  │           │  │  study files) │  │                  │ │
│  └──────────┘  └───────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Learning Phases

Each phase introduces 1-2 new technologies. Each results in a working PR with tests and a Claude Code review.

### Phase 1: Foundations
**Learn: Git, GitHub, Claude Code CLI**

- Initialize the repo, make first commits, create branches
- Use Claude Code to scaffold Next.js project with TypeScript
- Write `CLAUDE.md` with project standards
- Create first PR and merge it
- **Deliverable:** Landing page with basic layout pushed to GitHub

### Phase 2: UI & Components
**Learn: React, Tailwind CSS, shadcn/ui**

- Build dashboard layout, sidebar navigation, file browser shell
- Learn component composition and responsive design
- Use Claude Code to generate and refine components
- **Deliverable:** Full responsive UI shell (no data yet)

### Phase 3: Data Layer
**Learn: SQLite, Drizzle ORM**

- Design database schema: files, topics, progress records
- Build API routes for CRUD operations
- Learn migrations, queries, relationships
- **Deliverable:** Working file organization + progress tracking with persistent data

### Phase 4: Testing
**Learn: Playwright, E2E testing patterns**

- Install Playwright, write first E2E test
- Learn selectors, assertions, page object pattern
- Test all flows built in Phases 2-3: navigation, CRUD, progress updates
- Configure `playwright.config.ts` with webServer auto-start
- **Deliverable:** Full E2E test suite covering core user flows

### Phase 5: CI/CD Pipeline
**Learn: GitHub Actions workflows**

- Create `.github/workflows/playwright.yml`
- Learn workflow syntax: triggers, jobs, steps, matrix, artifacts
- Configure test retries, trace capture, HTML report upload
- See tests pass/fail automatically on PRs
- **Deliverable:** Automated quality gate — no PR merges without green tests

### Phase 6: Claude Code Cloud
**Learn: Claude Code Action, AI in CI/CD**

- Create `.github/workflows/claude.yml`
- Install Claude GitHub App on the repository
- Learn `@claude` commands: review, fix, diagnose
- Set up auto-review on PR open
- **Deliverable:** AI-powered PR reviews and automated fix suggestions

### Phase 7: Google Drive Sync
**Learn: OAuth, external APIs, background jobs**

- Set up Google Cloud project and Drive API credentials
- Implement OAuth flow for Google account connection
- Build polling-based auto-sync for a Drive folder
- Import PDFs, docs, markdown, text files
- Display sync status in the UI
- **Deliverable:** Working Google Drive auto-sync with file import

### Phase 8: AI Study Tools
**Learn: Claude API, GraphRAG, knowledge graphs**

- Process imported documents into chunks
- Build knowledge graph connecting concepts across documents
- Implement graph-based RAG for cross-document Q&A
- Generate summaries, flashcards, quizzes from materials
- Visualize concept connections as an interactive graph
- **Deliverable:** AI-powered study features with GraphRAG

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| UI Components | shadcn/ui |
| Styling | Tailwind CSS |
| Database | SQLite via better-sqlite3 |
| ORM | Drizzle ORM |
| AI | Claude API (Anthropic SDK) |
| Knowledge Graph | GraphRAG |
| File Sync | Google Drive API |
| E2E Testing | Playwright |
| CI/CD | GitHub Actions |
| AI in CI | anthropics/claude-code-action |

## Project Standards

- TypeScript strict mode throughout
- All new features must have Playwright E2E tests
- Every feature is a branch + PR (never commit directly to main)
- Conventional commits (`feat:`, `fix:`, `test:`, `docs:`, `ci:`)
- Components in `src/components/`
- API routes in `src/app/api/`
- E2E tests in `tests/e2e/`
- Database schema in `src/db/`

## Success Criteria

By the end of this project, you will have:
1. A working, useful learning companion app you actually use
2. Hands-on experience with every technology in the stack
3. A GitHub repo with a clean PR history showing your learning progression
4. A CI/CD pipeline with automated testing and AI-powered reviews
5. A portfolio piece demonstrating full-stack development skills
