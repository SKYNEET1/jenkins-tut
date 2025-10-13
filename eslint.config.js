import globals from "globals";

export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      globals: { ...globals.node, ...globals.es2021 },
    },
    rules: {
      eqeqeq: ["error", "always"],
      semi: ["error", "always"],
    },
  },
];
