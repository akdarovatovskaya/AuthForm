import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettier from "eslint-config-prettier";

export default [
    {
        ignores: ["dist/**", "node_modules/**", "coverage/**"]
    },

    js.configs.recommended,

    ...tseslint.configs.strict,

    {
        files: ["**/*.ts"],

        languageOptions: {
            globals: {
                ...globals.browser
            }
        },

        rules: {
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/no-unused-vars": "error",
            "no-console": [
                "warn",
                {
                    allow: ["warn", "error"]
                }
            ],
            eqeqeq: ["error", "always"],
            "prefer-const": "error",
            "no-var": "error"
        }
    },

    {
        files: ["*.config.js", "*.config.ts"],

        languageOptions: {
            globals: {
                ...globals.node
            }
        }
    },

    prettier
];
