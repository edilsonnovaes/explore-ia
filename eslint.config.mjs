import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    plugins: { vitest },
    rules: {
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          doMock: "Mocks are not allowed in tests.",
          fn: "Mocks are not allowed in tests.",
          mock: "Mocks are not allowed in tests.",
          spyOn: "Mocks are not allowed in tests.",
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
