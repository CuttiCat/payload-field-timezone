import { defineConfig } from "tsdown"

const shared = {
  dts: true,
  tsconfig: "./tsconfig.build.json",
  unbundle: true,
  checks: {
    moduleLevelDirective: false,
    pluginTimings: false,
  },
} as const

export default defineConfig([
  {
    ...shared,
    entry: { index: "./lib/index.ts" },
    platform: "neutral",
    outDir: "./dist/field",
  },
  {
    ...shared,
    entry: { index: "./lib/client/index.ts" },
    platform: "browser",
    outDir: "./dist/client",
  },
])
