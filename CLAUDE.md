# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ Read this first

This project runs **Next.js 16.2.9 + React 19**, which has **breaking changes vs. older Next.js you may know** (APIs, conventions, file structure). Before writing any code that touches Next.js APIs, read the relevant guide under `node_modules/next/dist/docs/` (`01-app`, `02-pages`, `03-architecture`) and heed deprecation notices. Do not assume training-data behavior.

## Project

**Arcade Vault** — online gaming platform where users play and compete for the highest score. Currently a fresh scaffold (only `app/layout.tsx` + `app/page.tsx` exist; page content is still the starter template).

Development follows **Spec Driven Design** via the `/spec` and `/spec-impl` workflows (see `README.md`). Write/refine the spec before implementing.

## Commands

```bash
npm run dev     # dev server (Turbopack)
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint (flat config, eslint.config.mjs)
```

No test runner is configured yet.

## Architecture

- **App Router** under `app/`. `layout.tsx` is the root layout (sets `<html>`/`<body>`, loads Geist fonts via `next/font/google`, imports `globals.css`).
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` (`postcss.config.mjs`). No `tailwind.config` — v4 is CSS-first; configure in `globals.css`.
- **TypeScript**: strict mode. Path alias `@/*` → repo root.
- **Static assets** in `public/`.
