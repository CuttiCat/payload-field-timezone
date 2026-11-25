import type { GlobalConfig } from "payload"
import { timezoneField } from "@cutticat/payload-field-timezone"

/** Time zone inputs next to a date field: both take the list from `admin.timezones`. */
export const Timezones: GlobalConfig = {
  slug: "timezones",
  fields: [
    timezoneField({
      name: "timeZone",
      label: "Time zone",
      required: true,
      admin: { description: "Required, starts at the config's default time zone." },
    }),
    timezoneField({ name: "optionalTimeZone", label: "Optional time zone" }),
    timezoneField({ name: "fixedTimeZone", label: "Fixed", admin: { readOnly: true } }),
    {
      name: "startsAt",
      type: "date",
      label: "Starts at",
      timezone: true,
      admin: { date: { pickerAppearance: "dayAndTime" } },
    },
  ],
}
