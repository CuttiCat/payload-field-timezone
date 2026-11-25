import { type TextField, type TextFieldSingleValidation, validations } from "payload"
import type { FullyUndefinable } from "@cutticat/types"

/**
 * Options of {@link timezoneField}: a Payload `text` field config without `type` and the
 * settings that do not apply to one time zone (`hasMany`, rows, lengths).
 */
export type TimezoneFieldOptions = Omit<
  TextField,
  "type" | "hasMany" | "maxRows" | "minRows" | "maxLength" | "minLength" | "validate"
> &
  FullyUndefinable<{
    /**
     * Validation to run after the time zone check. Defaults to Payload's text validation, which
     * checks `required`.
     */
    validate: TextFieldSingleValidation
  }>

/**
 * Builds a Payload `text` field that holds a time zone, such as `Asia/Yerevan`: the time zone
 * picker of a date field with `timezone`, on its own.
 *
 * The admin input is a searchable select over `admin.timezones.supportedTimezones` of the
 * Payload config, the list date fields offer. A new document starts with
 * `admin.timezones.defaultTimezone` unless the options set `defaultValue`.
 *
 * Validation runs on the server, for the admin and the API: a value outside the list is rejected
 * with Payload's `validation:invalidSelection`, then Payload's text validation, or `validate`
 * from the options, checks the rest.
 *
 * Generated types give the field Payload's `SupportedTimezones`, the union of the listed values,
 * as for the time zone of a date field.
 *
 * @param options - Text field config without `type`.
 * @returns A text field with the time zone select and validation.
 * @example
 * ```typescript
 * timezoneField({ name: "timeZone", required: true })
 * ```
 */
export function timezoneField({
  admin,
  defaultValue = ({ req }) => req.payload.config.admin.timezones.defaultTimezone,
  typescriptSchema,
  validate,
  ...field
  // Readonly, not DeepReadonly: on Payload's field config type it exceeds TypeScript's
  // instantiation depth
}: Readonly<TimezoneFieldOptions>): TextField {
  const nextValidate = validate ?? validations.text

  return {
    ...field,
    type: "text",
    defaultValue,
    typescriptSchema: [
      // The type of a date field's time zone, `null` added for an optional field. A `$ref` with
      // sibling keys, such as `description`, is inlined by the type generator; inside `oneOf` it
      // stays a reference
      ({ jsonSchema: { type, ...rest } }) => ({
        ...rest,
        oneOf: [
          { $ref: "#/definitions/supportedTimezones" },
          // Payload types an optional text field as `["string", "null"]`
          ...(Array.isArray(type) && type.includes("null") ? [{ type: "null" as const }] : []),
        ],
      }),
      ...(typescriptSchema ?? []),
    ],
    validate: (value, args) => {
      const { supportedTimezones } = args.req.payload.config.admin.timezones
      const isListed = supportedTimezones.some(timezone => timezone.value === value)

      // An empty value is left to `required`
      return value != null && value !== "" && !isListed
        ? args.req.t("validation:invalidSelection")
        : nextValidate(value, args)
    },
    admin: {
      ...admin,
      components: {
        ...admin?.components,
        Field: "@cutticat/payload-field-timezone/client#TimezoneField",
      },
    },
  }
}
