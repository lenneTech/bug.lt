# ADR-007: Tests run on Vitest with happy-dom and `@nuxt/test-utils`; lint and code style come from ESLint with `@nuxt/eslint-config` and its stylistic rules, without a separate formatter

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Tooling
**Origin:** reconstructed 2026-11-27 from eslint.config.mjs, vitest.config.ts, package.json (main), .github/workflows/release.yml, commit de1090f

## Context

The module needs a test runner that can run Nuxt module code and Vue components, and a linter. The first commit
(de1090f, 2025-09-05) brought the tool set of the official Nuxt module starter, and it has not changed since.

## Decision

- Tests run with Vitest in a `happy-dom` environment, with `@nuxt/test-utils` and a mocked `#imports`
  (`vitest.config.ts:4-8`, `vitest.config.ts:21-26`); `npm run test` is `vitest run`.
- Lint and code style come from ESLint 9 flat config with `createConfigForNuxt` from `@nuxt/eslint-config`, with the
  `tooling` rules for module authors and the `stylistic` rules (`eslint.config.mjs:2-15`). There is no Prettier or other
  formatter.
- `npm run test:types` runs `vue-tsc --noEmit` for the module and the playground.
- The release workflow runs lint and tests before every release
  (`.github/workflows/release.yml`, steps "Lint" and "Test").

## Rationale

Not documented. [inferred] It is the default of the Nuxt module starter: `eslint.config.mjs` still carries the
starter's comments ("Run `npx @eslint/config-inspector` to inspect the resolved config interactively", "Rules for module
authors", "Rules for formatting"), and `@nuxt/test-utils` with Vitest is what that starter sets up.

## Rejected alternatives

None documented.

## Consequences

- Formatting is enforced by `npm run lint` (`@stylistic` rules); adding a separate formatter would fight these rules.
- Moving to another linter or test runner (for example oxlint, which other lenne.Tech repositories use) changes this
  decision and the release gate in `release.yml`.

## Evidence

- de1090f (2025-09-05) "first commit": `eslint.config.mjs`, `vitest.config.ts`, the test suite under `test/`
- `eslint.config.mjs:1-30`; `vitest.config.ts:1-27`; `package.json` scripts `lint`, `test`, `test:types` (main)
- `.github/workflows/release.yml` steps "Lint" and "Test"
