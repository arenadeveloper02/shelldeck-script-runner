# ShellDeck — Analysis Script Runner

A Node.js-powered dashboard that mounts server directories as workspaces and executes analysis shell commands against them, capturing stdout, stderr, exit codes and durations for every run.

## Features

- Register workspace directories (mount points) with name, path and description
- Define reusable analysis commands per workspace
- Server-side execution via Node `child_process` with the workspace directory as `cwd` (120s timeout, 10MB output buffer)
- Full run history with status, exit code and duration
- Terminal-style output viewer for stdout and stderr
- Dashboard stats: workspaces, scripts, runs and success rate

## Tech stack

- Next.js 15 (App Router) + React 19
- TypeScript (strict)
- Tailwind CSS 3
- Prisma + Neon Postgres

## Local setup

1. `npm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to a Postgres connection string
3. `npx prisma db push`
4. `npm run dev` and open http://localhost:3000

## Deploy notes

- On Vercel with a connected Neon database, `DATABASE_URL` is injected automatically; the build script runs `prisma generate && prisma db push && next build`.
- Commands execute on the server that hosts the app — the workspace path must exist on that machine. Only expose this tool to trusted users, since it runs arbitrary shell commands.
