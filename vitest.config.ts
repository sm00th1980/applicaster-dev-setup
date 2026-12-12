import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: [["text", { skipFull: false }], "html", "lcov"],
      reportsDirectory: "coverage",
      include: ["src/**/*.{ts,tsx}"],
      // entry point mounts App; types.ts declares no runtime code
      exclude: ["src/main.tsx", "src/templates/types.ts"],
      thresholds: {
        statements: 95,
        branches: 95,
        functions: 90,
        lines: 100,
      },
    },
  },
});
