# AGENTS.md

## Project

Water level monitoring dashboard (Next.js App Router, MUI + Tailwind, Recharts, TanStack Query).

## Tooling

**Runtime:** [mise-en-place](https://mise.jdx.dev) manages the `bun` version — run `mise install` before anything else to get the correct Bun version (1.4.5) on your PATH.

**Package manager:** `bun` (not npm/yarn/pnpm).

## Setup

```bash
mise install   # installs bun (version per mise.toml)
bun install    # installs dependencies
```

## Stack

- **Framework:** Next.js (App Router)
- **UI:** MUI v9 + Tailwind CSS v4 + Emotion
- **Charts:** Recharts
- **Data fetching:** TanStack Query v5
- **Date handling:** date-fns v4
- **Language:** TypeScript (strict)

## Code conventions

- Tabs for indentation
- No comments — prefer self-documenting names
- Linter config in `.oxlintrc.json` and formatter config in `.oxfmtrc.json` are authoritative; defer to them

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
