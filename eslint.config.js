/* eslint-disable no-undef */
export default {
    env: {
        node: true,
        es2021: true,
    },
    extends: ["eslint:recommended"],
    rules: {
        eqeqeq: ["error", "always"], // enforce ===
        semi: ["error", "always"],   // enforce ;
    },
};
