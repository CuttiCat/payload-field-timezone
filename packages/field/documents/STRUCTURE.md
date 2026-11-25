# @cutticat/payload-field-timezone structure

> File and directory organization of the Payload time zone field.

## Contents

- [Overview](#overview)
- [Package directory](#package-directory)
- [Configuration](#configuration)

## Overview

`@cutticat/payload-field-timezone` builds a Payload `text` field with the time zone picker of date
fields. Source lives in `lib/`, tests in `tests/`, build output in `dist/`.

The root entry is safe to import from Payload config. `./client` is the admin component and
carries `"use client"`.

## Package directory

- `packages/field/`
  - `lib/` — library source
    - `field.ts` — `timezoneField`: config, import-map path, default value, validation against
      `admin.timezones`
    - `index.ts` — public entry
    - `client/` — `"use client"`
      - `TimezoneField.tsx` — admin input on Payload's `SelectInput`, options from
        `admin.timezones`
      - `index.ts` — client entry
  - `tests/` — tests mirroring `lib/` (Node.js test runner, native type stripping)
    - `field.test.ts` — config, default value and validation as `timezoneField` wires them
  - `documents/` — this file and SCRIPTS
  - `dist/` — build output (generated, not committed)
    - `field/` — config entry
    - `client/` — admin component
  - `package.json`
  - `tsconfig.json`
  - `tsconfig.build.json`
  - `tsdown.config.ts`
  - `LICENSE.txt` — copy of the workspace license, so the npm package carries it
  - `README.md`

Workspace layout, lint, and CI live at the git root. See
[the workspace structure](../../../documents/STRUCTURE.md).

## Configuration

- **package.json** `imports` — subpath import `#/*` → `./lib/*`; tests import the code under
  test through it (`lib/` uses relative imports)
- **tsconfig.json** — TypeScript 7 for `lib/` and `tests/`; `.ts` import extensions and erasable
  syntax only, so Node.js runs the sources as is; JSX for the admin components; `lib` matches the
  `engines.node` floor plus `dom`
- **tsconfig.build.json** — extends tsconfig, `lib/` only for production build, with
  `isolatedDeclarations`
- **tsdown.config.ts** — two entries with sibling outputs, so one build's clean does not wipe
  the other: `lib/index.ts` → `dist/field/`, `lib/client/index.ts` → `dist/client/`
