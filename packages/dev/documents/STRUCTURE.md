# Playground structure

> File and directory organization of `@cutticat/payload-field-timezone-dev` (`packages/dev`).

## Contents

- [Overview](#overview)
- [Package directory](#package-directory)
- [Configuration](#configuration)

## Overview

Private Next.js + Payload 3 app. It depends on `@cutticat/payload-field-timezone` via
`workspace:*` as an injected copy of `packages/field`, built output included. The copy resolves
the field's peer dependencies to the playground's own `payload` and `@payloadcms/ui`: with a plain
workspace link the field would load its own TypeScript 7 build of them, and the admin would run
two `@payloadcms/ui` instances that do not share React context.

## Package directory

- `packages/dev/`
  - `src/`
    - `app/(payload)/` — admin UI and REST (`/api/[...slug]`)
      - `admin/importMap.js` — Payload import map (generated)
      - `admin/[[...segments]]/` — admin catch-all
    - `app/(frontend)/` — redirects `/` to `/admin`
    - `payload/`
      - `config.ts` — SQLite, Users, Offices, Timezones global, `admin.timezones` with
        `Asia/Yerevan` added
      - `collections/` — `Users` (auth), `Offices` (list view, field in an array row)
      - `globals/` — `Timezones` (required, optional and read-only fields, a date field with
        `timezone`)
      - `types.ts` — generated Payload types
    - `lib/paths.ts` — `src/`, `data/`
  - `data/` — SQLite (`payload.db`, gitignored)
  - `next.config.ts` — `withPayload`
  - `tsconfig.json` — `@/*` → `./src/*`, `@payload-config` → `src/payload/config.ts`
  - `.next/` — Next cache (gitignored)
  - `documents/` — this file and SCRIPTS
  - `README.md`
  - `package.json`

## Configuration

- **src/payload/config.ts** — every Payload admin language, global `timezones`, collection
  `offices`; admin user is created on first boot
- **package.json** `dependenciesMeta` — the field is injected, see [Overview](#overview)
- **tsconfig.json** — TypeScript 6 (Next.js needs the TypeScript JS API); paths without
  `baseUrl`, which TypeScript 6 deprecates; Next `jsx: react-jsx`; `next-env.d.ts` excluded so
  `tsc --noEmit` does not need `.next`
