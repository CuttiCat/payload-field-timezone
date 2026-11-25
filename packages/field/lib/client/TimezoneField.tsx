"use client"

import { type ReactSelectOption, SelectInput, useConfig, useField } from "@payloadcms/ui"
import { mergeFieldStyles } from "@payloadcms/ui/shared"
import type { TextFieldClientComponent } from "payload"
import { useCallback, useMemo } from "react"
import { omitUndefined } from "@cutticat/objects"

/**
 * Admin input of {@link timezoneField}: Payload's select input over a text field, with the time
 * zones of `admin.timezones` in the Payload config, the list date fields offer.
 *
 * @param props - Payload text field client props.
 * @returns The field.
 */
export const TimezoneField: TextFieldClientComponent = ({
  field,
  path: pathFromProps,
  readOnly,
}) => {
  // Field

  const {
    admin: { className, description, placeholder, readOnly: readOnlyFromConfig } = {},
    label,
    localized,
    required,
  } = field

  const {
    config: {
      admin: {
        timezones: { supportedTimezones },
      },
    },
  } = useConfig()

  const {
    customComponents: { AfterInput, BeforeInput, Description, Error: ErrorComponent, Label } = {},
    disabled,
    path,
    setValue,
    showError,
    value,
  } = useField<string | null>({ potentiallyStalePath: pathFromProps })

  // Payload hands a custom input the document's and the access read-only, not `admin.readOnly`.
  // A parent field's `admin.readOnly` does not reach a custom input at all
  const isReadOnly = readOnly || disabled || readOnlyFromConfig === true
  const style = useMemo(() => mergeFieldStyles(field), [field])

  // Handlers

  const handleChange = useCallback(
    (selected: ReactSelectOption | ReactSelectOption[] | null) => {
      if (isReadOnly) return

      // react-select hands `null` when the value is cleared
      const option = Array.isArray(selected) ? selected[0] : selected

      setValue(typeof option?.value === "string" ? option.value : null)
    },
    [isReadOnly, setValue]
  )

  // Render

  return (
    <SelectInput
      {...omitUndefined({
        AfterInput,
        BeforeInput,
        className,
        Description,
        description,
        Error: ErrorComponent,
        Label,
        label,
        localized,
        // Payload's select translates a locale map too; its type is for a single string
        placeholder: placeholder as string | undefined,
        required,
        showError,
        value: value ?? undefined,
      })}
      isClearable={!required}
      name={path}
      onChange={handleChange}
      options={supportedTimezones}
      path={path}
      readOnly={isReadOnly}
      style={style}
    />
  )
}
