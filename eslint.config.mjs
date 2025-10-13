/* eslint-env node */
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"], languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      sourceType: "commonjs"
    },
    rules: {
      eqeqeq: ["error", "always"],   // require ===
      semi: ["error", "always"],     // require ;
      "no-unused-vars": "warn",      // warn unused vars
      "no-console": "off"            // allow console.log
    },
  },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
]);
