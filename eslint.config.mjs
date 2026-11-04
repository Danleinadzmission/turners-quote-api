import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    // Server code gets Node globals (require, process, __dirname).
    files: ["**/*.{js,cjs,mjs}"],
    ignores: ["public/**"],
    languageOptions: { globals: globals.node },
    // Allow unused args starting with "_" (e.g. Express error handler's _next).
    rules: { "no-unused-vars": ["error", { argsIgnorePattern: "^_" }] },
  },
  {
    // .js files follow package.json "type".
    files: ["**/*.js"],
    ignores: ["public/**"],
    languageOptions: { sourceType: "commonjs" },
  },
  {
    // Jest test files (describe, test, expect).
    files: ["**/*.test.js"],
    languageOptions: { globals: globals.jest },
  },
  {
    // Browser code served from public/.
    files: ["public/**/*.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
  },
];
