# ADR-019: With `ui: true` the module declares `@nuxt/ui` as a module dependency (`moduleDependencies`) instead of installing it in `setup`

**Date:** 2026-12-09 · **Status:** proposed · **Topic:** UI
**Supersedes:** [ADR-009](009-nuxt-ui-is-the-default-ui-kit-and-the-module-installs-it.md) (partially)
**Origin:** review of PR #9 (DEV-3107), 2026-12-09

## Context

ADR-009 has the module register `@nuxt/ui` itself with `installModule('@nuxt/ui')` in `setup` when `ui: true`, so a
consumer lists only `@lenne.tech/bug.lt` in `modules`. DEV-3107 moved `@nuxt/ui` from exactly 4.2.1 to `^4.8.1`
(ADR-018). From 4.7 on, `@nuxt/ui` declares the modules it builds on (`@nuxt/icon`, `@nuxt/fonts`,
`@nuxtjs/color-mode`) as `moduleDependencies` instead of installing them in its own `setup`. `installModule()` does not
read `moduleDependencies` (`@nuxt/kit` marks it `@deprecated Use module dependencies`), so `@nuxt/icon` was never set up
and an app configured as the README shows failed to build:
`[UNLOADABLE_DEPENDENCY] Could not load .nuxt/nuxt-icon-svg`. The playground and the customer apps register
`@nuxt/ui` themselves, which is why neither the checks nor the projects showed it.

## Decision

- With `ui: true` the module declares `@nuxt/ui` in `moduleDependencies` (`src/module.ts`), so Nuxt sets it up together
  with its own module dependencies. `setup` no longer calls `installModule('@nuxt/ui')`.
- With `ui: false`, or with `enabled: false`, the module declares no dependency.
- Unchanged from ADR-009: `@nuxt/ui` is the default UI kit, and consumers list only `@lenne.tech/bug.lt` in `modules`.

## Rationale

Module dependencies are the mechanism Nuxt provides for one module to bring another (`@nuxt/kit` 4.x, available from
the lowest `@nuxt/kit` the module allows, 4.2.1), and the only one that resolves the module dependencies of `@nuxt/ui`
4.7 and later. The README setup builds again with it (reproduced on Nuxt 4.7.1, see Evidence).

## Rejected alternatives

- **Keep `installModule` and also install `@nuxt/icon`, `@nuxt/fonts` and `@nuxtjs/color-mode` by hand:** repeats
  what `@nuxt/ui` declares and breaks again whenever its list changes.
- **Require consumers to register `@nuxt/ui` themselves:** contradicts ADR-009 and breaks every app set up as the
  README shows.

## Consequences

- Apps that register `@nuxt/ui` themselves keep working; Nuxt installs a module once.
- `test/module.test.ts` checks the declared dependencies for the default, for `ui: false` and for `enabled: false`.
- A change of how bug.lt loads `@nuxt/ui` needs a build of an app that lists only bug.lt in `modules`; the playground
  registers `@nuxt/ui` itself and cannot show such a break.

## Evidence

- Review of PR #9 (DEV-3107), 2026-12-09: a scratch app with only `@lenne.tech/bug.lt` in `modules` fails to build on
  Nuxt 4.7.1 and 4.3.1 with the packed branch, and builds with this change.
- `node_modules/@nuxt/ui/dist/module.mjs` (4.13.1): `moduleDependencies(nuxt)` returns `@nuxt/icon`, `@nuxt/fonts`,
  `@nuxtjs/color-mode`.
- `src/module.ts` (`moduleDependencies`), `test/module.test.ts` (`moduleDependencies` tests)
