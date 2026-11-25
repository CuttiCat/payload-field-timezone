import type { CollectionConfig } from "payload"
import { timezoneField } from "@cutticat/payload-field-timezone"

/** List view and an array row with the time zone field. */
export const Offices: CollectionConfig = {
  slug: "offices",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "timeZone"],
  },
  fields: [
    { name: "name", type: "text", required: true },
    timezoneField({ name: "timeZone", label: "Time zone" }),
    {
      name: "branches",
      type: "array",
      fields: [timezoneField({ name: "timeZone", label: "Branch time zone", required: true })],
    },
  ],
}
