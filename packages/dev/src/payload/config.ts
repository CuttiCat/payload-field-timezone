import { sqliteAdapter } from "@payloadcms/db-sqlite"
import { translations as supportedLanguages } from "@payloadcms/translations/all"
import { buildConfig } from "payload"
import { payloadDatabaseFile, payloadTypesFile, srcDir } from "@/lib/paths"
import { Offices, Users } from "./collections/index"
import { Timezones } from "./globals/index"

const devUser = {
  email: "dev@local.test",
  password: "devdevdev",
} as const

const secret = "payload-field-timezone-dev-secret-value"

export default buildConfig({
  secret,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: srcDir,
    },
    // Payload's list has no Asia/Yerevan: add it next to Baku, with the same label format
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
  typescript: {
    outputFile: payloadTypesFile,
  },
  i18n: {
    supportedLanguages,
  },
  graphQL: {
    disable: true,
  },
  db: sqliteAdapter({
    client: { url: `file:${payloadDatabaseFile}` },
    push: true,
  }),
  collections: [Users, Offices],
  globals: [Timezones],
  onInit: async payload => {
    const existing = await payload.find({ collection: "users", limit: 1 })

    if (existing.totalDocs > 0) return

    await payload.create({
      collection: "users",
      data: devUser,
    })
  },
})
