import ultraciteCoreConfig from "ultracite/oxlint/core";
import ultraciteReactConfig from "ultracite/oxlint/react";
import { defineConfig } from "vite-plus";

// ultracite 7.9.x wires some rules through oxlint JS plugins
// (eslint-plugin-github, eslint-plugin-sonarjs, react-doctor) that this
// toolchain does not install, so oxlint fails to resolve them at config parse.
// We only spread ultracite's `rules`/`overrides` (not its `jsPlugins`), so drop
// the corresponding rule prefixes to keep the rest of the preset working.
const DISABLED_LINT_PLUGIN_PREFIXES = new Set([
  "github",
  "react-doctor",
  "sonarjs",
]);

const isDisabledPluginRule = (ruleName: string): boolean =>
  DISABLED_LINT_PLUGIN_PREFIXES.has(ruleName.split("/")[0] ?? "");

const withoutDisabledPluginRules = (
  rules: Record<string, unknown>
): typeof ultraciteCoreConfig.rules =>
  // Cast back to the oxlint rule-map type: filtering only removes keys, so the
  // result stays assignable, but Object.fromEntries widens the value type.
  Object.fromEntries(
    Object.entries(rules).filter(
      ([ruleName]) => !isDisabledPluginRule(ruleName)
    )
  ) as typeof ultraciteCoreConfig.rules;

const withoutDisabledPluginOverrides = <
  Override extends { rules?: Record<string, unknown> },
>(
  overrides: readonly Override[]
): Override[] =>
  overrides.map((override) =>
    override.rules
      ? { ...override, rules: withoutDisabledPluginRules(override.rules) }
      : override
  );

export default defineConfig({
  fmt: {
    arrowParens: "always",
    bracketSameLine: false,
    bracketSpacing: true,
    endOfLine: "lf",
    experimentalSortImports: {
      ignoreCase: true,
      newlinesBetween: true,
      order: "asc",
    },
    experimentalSortPackageJson: true,
    ignorePatterns: ["**/.vite/**", "**/dist/**", "**/out/**", "**/routeTree.gen.ts"],
    jsxSingleQuote: false,
    printWidth: 80,
    quoteProps: "as-needed",
    semi: false,
    singleQuote: false,
    sortTailwindcss: {
      attributes: ["className"],
      stylesheet: "packages/ui/src/styles/globals.css",
    },
    tabWidth: 2,
    trailingComma: "none",
    useTabs: false,
  },
  lint: {
    env: ultraciteCoreConfig.env,
    ignorePatterns: [
      ...(ultraciteCoreConfig.ignorePatterns ?? []),
      "**/.vite/**",
      "**/dist/**",
      "**/out/**",
      "**/routeTree.gen.ts",
    ],
    overrides: withoutDisabledPluginOverrides([
      ...(ultraciteCoreConfig.overrides ?? []),
    ]),
    plugins: [
      ...(ultraciteCoreConfig.plugins ?? []),
      ...(ultraciteReactConfig.plugins ?? []),
    ],
    rules: withoutDisabledPluginRules({
      ...ultraciteCoreConfig.rules,
      ...ultraciteReactConfig.rules,
    }),
  },
  staged: {
    "*.{css,js,json,jsonc,jsx,ts,tsx}": "vp check --fix",
  },
});
