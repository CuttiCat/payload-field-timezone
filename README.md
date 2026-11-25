# @cutticat/payload-field-timezone

pnpm workspace for the Payload time zone field and a local admin playground.

## Packages

- [`packages/field`](./packages/field) — `@cutticat/payload-field-timezone`, published to npm
- [`packages/dev`](./packages/dev) — `@cutticat/payload-field-timezone-dev`, Payload 3 + Next playground
  (not published)

The workspace root is `@cutticat/payload-field-timezone-root` (`private`).

## Development

```bash
pnpm install
pnpm run build
```

Then:

```bash
cd packages/dev
pnpm dev
```

Open [http://localhost:3000/admin](http://localhost:3000/admin). Sign in with `dev@local.test` /
`devdevdev`, then open **Timezones**.

The playground loads the built field from an injected copy of `packages/field`, which pnpm
refreshes after `pnpm run build`. Rebuild after you change `lib/` if Next is already running.

## Documentation

- [Field README (npm)](./packages/field/README.md)
- [Playground README](./packages/dev/README.md)
- [Workspace structure](./documents/STRUCTURE.md)
- [Contributing](./documents/CONTRIBUTING.md)
