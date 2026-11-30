import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The mockup renderers are plain-node CommonJS tools, not site code. They
  // must stay `require()`: Playwright isn't a project dependency and is
  // resolved through NODE_PATH, which Node's ESM resolver ignores.
  {
    files: ["scripts/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    // Local `vercel build`/`vercel pull` artifacts (gitignored) — lint was
    // tripping on generated launcher code inside .vercel/output.
    ".vercel/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
