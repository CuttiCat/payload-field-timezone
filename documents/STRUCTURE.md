# @cutticat/payload-field-timezone structure

> File and directory organization of the `payload-field-timezone` git repository.

## Contents

- [Overview](#overview)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

pnpm workspace. The git root is `@cutticat/payload-field-timezone-root` (`private`). Packages:

- [`packages/field`](../packages/field) — `@cutticat/payload-field-timezone`, published to npm
- [`packages/dev`](../packages/dev) — `@cutticat/payload-field-timezone-dev`, Payload admin playground
  (not published)

Package layout lives next to the code:

- [Field structure](../packages/field/documents/STRUCTURE.md)
- [Playground structure](../packages/dev/documents/STRUCTURE.md)

## Root directory

- `payload-field-timezone/`
  - `packages/`
    - `field/` — published library (see its STRUCTURE)
    - `dev/` — playground (see its STRUCTURE)
  - `documents/` — workspace docs (STYLE_GUIDE, CONTRIBUTING, this file, root scripts)
  - `package.json` — `@cutticat/payload-field-timezone-root`
  - `pnpm-workspace.yaml`
  - `pnpm-lock.yaml`
  - `biome.json`
  - `gitflic-ci.yaml`
  - `.markdownlint.json`
  - `.editorconfig`
  - `.gitignore`
  - `.gitattributes`
  - `.husky/` — git hooks (`pre-commit`, `pre-push`), installed by `pnpm install`
  - `.vscode/`
    - `settings.json`
    - `extensions.json`
  - `LICENSE.txt`
  - `README.md` — workspace readme

## Configuration

- **biome.json** — lint, format and import order at the git root; the rules it enforces are
  listed in [STYLE_GUIDE.md](STYLE_GUIDE.md#checked-by-tools). Ignores generated `importMap.js`,
  `next-env.d.ts`, and Payload `types.ts` files. `packages/dev` is a Next.js app: it has its own
  import groups for `@/` and `@payload-config` and may omit file extensions. Markdown formatter
  off, markdownlint owns `.md`
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **gitflic-ci.yaml** — lint → test/build → publish `@cutticat/payload-field-timezone` from a tag
  pipeline; the npm token comes from the file the team runner mounts, `NPM_TOKEN` is the fallback
- **pnpm-workspace.yaml** — `packages/*` and dependency permissions: the install scripts of
  `esbuild` and `sharp` and the tsdown agent skills are denied. esbuild comes in through Payload
  (`tsx`) and tsdown, sharp is a playground dependency; both ship prebuilt binaries as optional
  dependencies, and their scripts only check or rebuild those. `@cutticat/*` skips the one-day
  `minimumReleaseAge` delay, since our own CI publishes it. `syncInjectedDepsAfterScripts` refreshes
  the playground's injected copy of the field after `build`
