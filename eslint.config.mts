import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import vitestGlobals from "eslint-plugin-vitest-globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  {
    files: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts}"],
    plugins: {
      "vitest-globals": vitestGlobals,
    },
    languageOptions: {
      globals: {
        ...vitestGlobals.environments.env.globals,
      },
    },
  },
]);
