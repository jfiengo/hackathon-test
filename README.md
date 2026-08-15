# hackathon-test

A minimal **Task Board** web app used to validate the Cloud Agent development
environment end to end. Built with React, Vite, and TypeScript.

## Prerequisites

- Node.js >= 20
- [pnpm](https://pnpm.io/) 10 (pinned via `packageManager` in `package.json`)

## Getting started

```bash
pnpm install        # install dependencies
pnpm dev            # start the dev server at http://localhost:5173
```

## Scripts

| Command          | Description                                  |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Start the Vite dev server (host, port 5173). |
| `pnpm build`     | Type-check and build the production bundle.  |
| `pnpm preview`   | Preview the production build locally.        |
| `pnpm lint`      | Run ESLint over the project.                 |
| `pnpm typecheck` | Run the TypeScript compiler with no emit.    |

## Features

- Add, complete, and delete tasks.
- Filter by All / Active / Completed.
- Tasks persist to `localStorage` across reloads.

## Cloud Agent environment

The Cloud Agent environment is defined in
[`.cursor/environment.json`](.cursor/environment.json). It installs
dependencies with a frozen lockfile and runs the dev server in a persistent
terminal.
