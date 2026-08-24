# Repository Summary: ShellDeck

> Auto-maintained by Sim Development. Last updated: 2026-08-24T11:09:42.893Z.

## Overview

A Node.js shell script runner dashboard: register workspace directories, define analysis commands, execute them server-side with captured stdout/stderr, and browse full run history with exit codes and durations.

**Repository:** `shelldeck-script-runner`  
**File count:** 30

## Features

- Register workspace directories (mount points) with name, path and description
- Create reusable analysis commands per workspace
- Execute commands server-side via Node child_process with the workspace as cwd
- Captured stdout, stderr, exit code and duration for every run
- Run history with status badges (running / success / failed)
- Detailed run view with terminal-style output blocks
- Dashboard stats: workspaces, scripts, total runs and success rate
- Postgres persistence via Prisma (no browser storage)

## Tech Stack

- Next.js ^15.3.3 (App Router)
- React ^19.0.0
- Tailwind CSS v3
- TypeScript
- Prisma + PostgreSQL (Neon on Vercel)

## Infrastructure

- **Neon project ID:** `dark-morning-49037869` — managed by Sim Development; do not delete or replace
- **DATABASE_URL:** set on Vercel when Neon is connected — do not commit real credentials

## Routes & Pages

- `/` — `app/page.tsx`
- `/runs` — `app/runs/page.tsx`
- `/runs/:id` — `app/runs/[id]/page.tsx`
- `/workspaces/:id` — `app/workspaces/[id]/page.tsx`

## Database Models

- `Workspace`
- `Script`
- `Run`

## File Inventory

### App pages

- `app/error.tsx`
- `app/globals.css`
- `app/layout.tsx`
- `app/not-found.tsx`
- `app/page.tsx`
- `app/runs/[id]/page.tsx`
- `app/runs/page.tsx`
- `app/workspaces/[id]/page.tsx`

### Components

- `components/DashboardClient.tsx`
- `components/Navbar.tsx`
- `components/OutputBlock.tsx`
- `components/RunDetailClient.tsx`
- `components/RunsClient.tsx`
- `components/StatusBadge.tsx`
- `components/WorkspaceClient.tsx`

### Libraries

- `lib/actions.ts`
- `lib/prisma.ts`
- `lib/types.ts`
- `lib/utils.ts`
- `prisma/schema.prisma`

### Config

- `.env.example`
- `.gitignore`
- `next-env.d.ts`
- `next.config.ts`
- `package.json`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `tsconfig.json`

### Other

- `README.md`
- `REPO_SUMMARY.md`

## Complete File Index

- `.env.example`
- `.gitignore`
- `README.md`
- `REPO_SUMMARY.md`
- `app/error.tsx`
- `app/globals.css`
- `app/layout.tsx`
- `app/not-found.tsx`
- `app/page.tsx`
- `app/runs/[id]/page.tsx`
- `app/runs/page.tsx`
- `app/workspaces/[id]/page.tsx`
- `components/DashboardClient.tsx`
- `components/Navbar.tsx`
- `components/OutputBlock.tsx`
- `components/RunDetailClient.tsx`
- `components/RunsClient.tsx`
- `components/StatusBadge.tsx`
- `components/WorkspaceClient.tsx`
- `lib/actions.ts`
- `lib/prisma.ts`
- `lib/types.ts`
- `lib/utils.ts`
- `next-env.d.ts`
- `next.config.ts`
- `package.json`
- `postcss.config.mjs`
- `prisma/schema.prisma`
- `tailwind.config.ts`
- `tsconfig.json`

## Latest Change

- **Updated at:** 2026-08-24T11:09:42.893Z
- **Request:** Create a Node.js shell script runner that mounts a directory and executes analysis commands
