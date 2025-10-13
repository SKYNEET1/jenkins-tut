module.exports = {
    env: {
        node: true,
        es2021: true
    },
    extends: ["eslint:recommended"],
    rules: {
        eqeqeq: ["error", "always"],   // force ===
        semi: ["error", "always"],     // require ;
        "no-unused-vars": "warn",
        "no-console": "off"
    }
};
