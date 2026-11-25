# @cutticat/payload-field-timezone

A [Payload CMS](https://payloadcms.com/) 3 field for a time zone, such as `Asia/Yerevan`: the time
zone picker of date fields, on its own.

## Contents

- [Why](#why)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Time zone list](#time-zone-list)
- [Validation](#validation)
- [API](#api)
- [Documentation](#documentation)
- [Requirements](#requirements)

## Why

Payload has no time zone field. Its time zone picker comes only with a `date` field that sets
`timezone`, and stores the zone in a hidden select next to the date. A document that needs a time
zone of its own, such as the clock of opening hours, ends up with a plain text field and typos like
`Asia/Yerevn`.

`timezoneField` is a text field with the same list and the same kind of select, and the server
rejects anything outside the list.

## Installation

```bash
pnpm add @cutticat/payload-field-timezone
```

`payload`, `@payloadcms/ui`, and `react` are peer dependencies.

## Quick start

```typescript
import type { GlobalConfig } from "payload"
import { timezoneField } from "@cutticat/payload-field-timezone"

export const Schedule: GlobalConfig = {
  slug: "schedule",
  fields: [timezoneField({ name: "timeZone", label: "Time zone", required: true })],
}
```

The options are those of a `text` field without `type`, `hasMany`, `minLength`, `maxLength`,
`minRows`, and `maxRows`. `admin.components.Field` is the time zone select, which takes
`admin.placeholder`; `autoComplete` and `rtl` do not apply to it. Then run
`payload generate:importmap`: it picks up `@cutticat/payload-field-timezone/client#TimezoneField`.

The database stores the zone's value, such as `Asia/Yerevan`, or `null` when the field is empty.
The list view shows the value as is. `payload generate:types` types it as `SupportedTimezones`, the
union of the values in `admin.timezones`, as for the time zone of a date field; your own
`typescriptSchema` runs after that.

A new document starts with `admin.timezones.defaultTimezone`, as a date field does. A
`defaultValue` in the options replaces it; `defaultValue: () => undefined` leaves the field empty.

A parent field's `admin.readOnly`, such as on an `array` or a `group`, does not lock the select:
Payload hands that state to its own inputs, not to a custom `Field` component. Set
`admin.readOnly` on the time zone field itself.

## Time zone list

The field offers `admin.timezones.supportedTimezones` of the Payload config, the list and labels
date fields use. Payload's default list has 47 zones. To add one, extend it in the config; this
puts `Asia/Yerevan`, which the default list lacks, next to Baku:

```typescript
import { buildConfig } from "payload"

export default buildConfig({
  admin: {
    timezones: {
      defaultTimezone: "Asia/Yerevan",
      supportedTimezones: ({ defaultTimezones }) =>
        defaultTimezones.flatMap(timezone =>
          timezone.value === "Asia/Baku"
            ? [timezone, { label: "(UTC+04:00) Yerevan", value: "Asia/Yerevan" }]
            : [timezone]
        ),
    },
  },
  // ...
})
```

## Validation

The field's `validate` runs on the server, for saves from the admin and the API:

- a value that is not in `admin.timezones.supportedTimezones` is rejected with Payload's "This
  field has an invalid selection." The comparison is exact: `asia/yerevan` is rejected
- then Payload's text validation checks `required`, or your own `validate`, if you pass one

A zone removed from the config stays in documents that saved it, and their next save fails until
an editor picks another zone.

## API

### Root entry

- `timezoneField(options)` — a Payload `text` field config with the time zone select and
  validation. `options` is a text field config without `type` and the multi-value and length
  settings
- `TimezoneFieldOptions` — type of `options`

### `./client`

- `TimezoneField` — the admin input. Payload loads it through the import map

## Documentation

- [Project structure](./documents/STRUCTURE.md)
- [Scripts](./documents/SCRIPTS.md)
- [Style guide](../../documents/STYLE_GUIDE.md)
- [Contributing](../../documents/CONTRIBUTING.md)

## Requirements

- Node.js >= 24.14.0
- pnpm >= 12.21.0 for development
- Payload >= 3.80 and < 4
- React >= 19
