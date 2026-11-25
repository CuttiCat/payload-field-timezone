# @cutticat/payload-field-timezone-dev

Private Payload 3 + Next.js playground for [`@cutticat/payload-field-timezone`](../field). Not
published.

## Run

From the git root:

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
`devdevdev`. **Timezones** has a required, an optional and a read-only time zone field next to a
date field with `timezone`; all of them take the list from `admin.timezones`, which adds
`Asia/Yerevan`. **Offices** is the list view and an array row with the field.

The app depends on an injected copy of the field (`dependenciesMeta.injected`), so the field's
peers resolve to the playground's `payload` and `@payloadcms/ui`. pnpm refreshes the copy after
`pnpm run build`; rebuild after you change `lib/` if Next is already running.

## Documentation

- [Structure](./documents/STRUCTURE.md)
- [Scripts](./documents/SCRIPTS.md)
- [Workspace contributing](../../documents/CONTRIBUTING.md)
- [Style guide](../../documents/STYLE_GUIDE.md)
