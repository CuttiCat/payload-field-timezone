# Workspace scripts

> Commands from the git root [`package.json`](../package.json).

## Contents

- [Overview](#overview)
- [Scripts](#scripts)
- [Git hooks](#git-hooks)

## Overview

The root package does not build a library. It runs the same command in each workspace
package that defines it.

Package scripts:

- [Field](../packages/field/documents/SCRIPTS.md)
- [Playground](../packages/dev/documents/SCRIPTS.md)

## Scripts

| Script | What it runs |
| --- | --- |
| `lint` | Biome on the git root: style, formatting and import order |
| `lint:md` | markdownlint on workspace and package markdown |
| `build` | `build` in packages that have it (the field) |
| `test` | `test` in packages that have it (the field) |
| `typecheck` | `typecheck` in packages that have it (the playground) |
| `clean` | `clean` in packages that have it |
| `prepare` | installs git hooks from `.husky/`, runs by itself on `pnpm install` |

## Git hooks

`pnpm install` installs them from `.husky/` through `prepare`. Without `.git` husky does nothing
and exits with 0.

| Hook | Checks | Time |
| --- | --- | --- |
| `pre-commit` | `biome check --staged` on staged files | seconds |
| `pre-push` | `lint`, `lint:md`, `test`, `build` on each pushed branch tip | seconds |

`pre-push` runs the same scripts as [`gitflic-ci.yaml`](../gitflic-ci.yaml) except publishing.
Change both together. The hook prints the Node.js it runs on: a Git GUI or a non-interactive
shell may pick another one from `PATH`. What the hooks check and how to skip them: see
[CONTRIBUTING.md](./CONTRIBUTING.md#git-hooks).
