# Workspace scripts

> Commands from the git root [`package.json`](../package.json).

## Contents

- [Overview](#overview)
- [Scripts](#scripts)

## Overview

The root package does not build a library. It runs the same command in each workspace
package that defines it.

Package scripts:

- [Field](../packages/field/documents/SCRIPTS.md)
- [Playground](../packages/dev/documents/SCRIPTS.md)

## Scripts

| Script | What it runs |
| --- | --- |
| `lint` | Biome on the git root |
| `lint:md` | markdownlint on workspace and package markdown |
| `build` | `build` in packages that have it (the field) |
| `test` | `test` in packages that have it (the field) |
| `typecheck` | `typecheck` in packages that have it (the playground) |
| `clean` | `clean` in packages that have it |
