import assert from "node:assert/strict"
import { test } from "node:test"
import type { FieldHook, Timezone } from "payload"
import { type TimezoneFieldOptions, timezoneField } from "#/field.ts"

/** Time zones of the config the tests run against. */
const supportedTimezones: Timezone[] = [
  { label: "(UTC+04:00) Yerevan", value: "Asia/Yerevan" },
  { label: "(UTC+03:00) Moscow", value: "Europe/Moscow" },
]

/**
 * Payload request with only what the field reads.
 *
 * @param defaultTimezone - `admin.timezones.defaultTimezone`.
 * @returns The request.
 */
function requestOf(defaultTimezone?: string) {
  return {
    payload: { config: { admin: { timezones: { defaultTimezone, supportedTimezones } } } },
    t: (key: string) => key,
  }
}

/**
 * Runs the field's validation the way Payload does: the field config spread into the
 * arguments, Payload's message keys instead of messages.
 *
 * @param options - Field options.
 * @returns A function that validates one value.
 */
function validationOf(options: TimezoneFieldOptions) {
  const field = timezoneField(options)

  return (value: unknown) =>
    // biome-ignore lint/suspicious/noExplicitAny: Payload's validation arguments, reduced to what is read
    (field.validate as any)(value, { ...field, req: requestOf() })
}

test("timezoneField builds a text field with the time zone select", () => {
  const field = timezoneField({ name: "timeZone", required: true, label: "Time zone" })

  assert.equal(field.type, "text")
  assert.equal(field.name, "timeZone")
  assert.equal(field.required, true)
  assert.equal(
    field.admin?.components?.Field,
    "@cutticat/payload-field-timezone/client#TimezoneField"
  )
})

test("timezoneField passes admin config and hooks through", () => {
  const hook: FieldHook = ({ value }) => value
  const field = timezoneField({
    name: "timeZone",
    admin: { description: "All hours follow this clock.", width: "50%" },
    hooks: { beforeChange: [hook] },
  })

  assert.equal(field.admin?.description, "All hours follow this clock.")
  assert.equal(field.admin?.width, "50%")
  assert.deepEqual(field.hooks?.beforeChange, [hook])
})

test("timezoneField starts with the config's default time zone unless given one", () => {
  const { defaultValue } = timezoneField({ name: "timeZone" })

  assert.equal(typeof defaultValue, "function")
  // biome-ignore lint/suspicious/noExplicitAny: Payload's default value arguments, reduced to what is read
  assert.equal((defaultValue as any)({ req: requestOf("Asia/Yerevan") }), "Asia/Yerevan")
  // biome-ignore lint/suspicious/noExplicitAny: Payload's default value arguments, reduced to what is read
  assert.equal((defaultValue as any)({ req: requestOf() }), undefined)
  assert.equal(
    timezoneField({ name: "timeZone", defaultValue: "Europe/Moscow" }).defaultValue,
    "Europe/Moscow"
  )
  assert.equal(
    // biome-ignore lint/suspicious/noExplicitAny: Payload's default value arguments, reduced to what is read
    (timezoneField({ name: "timeZone", defaultValue: () => undefined }).defaultValue as any)(),
    undefined
  )
})

test("timezoneField validation accepts a time zone from the config", () => {
  assert.equal(validationOf({ name: "timeZone" })("Asia/Yerevan"), true)
})

test("timezoneField validation rejects a value outside the config's list", () => {
  const validate = validationOf({ name: "timeZone" })

  assert.equal(validate("Asia/Tokyo"), "validation:invalidSelection")
  assert.equal(validate("asia/yerevan"), "validation:invalidSelection")
  assert.equal(validate(42), "validation:invalidSelection")
})

test("timezoneField validation hands the empty value to Payload's text validation", () => {
  assert.equal(validationOf({ name: "timeZone" })(null), true)
  assert.equal(validationOf({ name: "timeZone", required: true })(null), "validation:required")
  assert.equal(validationOf({ name: "timeZone", required: true })(""), "validation:required")
})

test("timezoneField runs a custom validate after the time zone check", () => {
  const options = { name: "timeZone", validate: () => "custom" }

  assert.equal(validationOf(options)("Asia/Tokyo"), "validation:invalidSelection")
  assert.equal(validationOf(options)("Asia/Yerevan"), "custom")
})

test("timezoneField does not accept hasMany or length options", () => {
  // @ts-expect-error -- one field holds one time zone
  timezoneField({ name: "timeZones", hasMany: true })
  // @ts-expect-error -- the length of a time zone name is not the editor's choice
  timezoneField({ name: "timeZone", maxLength: 10 })
})

test("timezoneField types the value as Payload's SupportedTimezones", () => {
  const user = (args: { jsonSchema: object }) => ({ ...args.jsonSchema, title: "Zone" })
  const [toSupportedTimezones, own] =
    timezoneField({ name: "timeZone", typescriptSchema: [user] }).typescriptSchema ?? []
  const supportedTimezones = { $ref: "#/definitions/supportedTimezones" }

  assert.equal(own, user)
  assert.deepEqual(toSupportedTimezones?.({ jsonSchema: { type: "string", description: "d" } }), {
    description: "d",
    oneOf: [supportedTimezones],
  })
  assert.deepEqual(toSupportedTimezones?.({ jsonSchema: { type: ["string", "null"] } }), {
    oneOf: [supportedTimezones, { type: "null" }],
  })
})
