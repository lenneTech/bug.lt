# ADR-009: `@nuxt/ui` is the default UI kit, and the module installs it itself with `installModule` when `ui: true`, so consumers do not register it

**Date:** 2025-09-05 · **Status:** partially superseded by [ADR-019](019-with-ui-true-the-module-declares-nuxt-ui-as-a-module.md) · **Topic:** UI
**Origin:** reconstructed 2026-11-27 from src/module.ts, README.md, docs/1.getting-started.md, docs/4.usage.md, commit 7ae78df

## Context

The module's components were built with `@nuxt/ui` from the start (`UButton`, `UModal`, `UForm`), and in the first
commit `@nuxt/ui` was only a development dependency, so the consuming app had to provide it.
7ae78df (2025-09-05) made the module bring it along and added the `ui` option.

## Decision

- `@nuxt/ui` is the default UI kit of the module (`ui: true` by default, `src/module.ts:97`).
- With `ui: true` the module registers `@nuxt/ui` itself with `installModule('@nuxt/ui')` (`src/module.ts:146-149`);
  consumers list only `@lenne.tech/bug.lt` in `modules`.
- With `ui: false` the module does not install `@nuxt/ui`; what the module renders then is
  [ADR-014](014-ui-false-is-a-second-self-contained-implementation-without.md).
- How the `@nuxt/ui` dependency is declared in `package.json` (version and range) is not part of this decision.

## Rationale

Not documented. 7ae78df is titled "feat: add support for optional @nuxt/ui module and remove customCSS option" and
gives no body. [inferred] Consumers should not have to set up the UI kit themselves: the README since 7ae78df says
"@nuxt/ui wird automatisch hinzugefügt" (is added automatically), and `docs/4.usage.md:53-54` says the module "fits into
apps that already use it (Tailwind CSS 4)".

## Rejected alternatives

- **The consumer installs and registers `@nuxt/ui`** (the state of de1090f, `@nuxt/ui` among the development
  dependencies): replaced by 7ae78df; no reason recorded.
- **A `customCSS` option**: removed in the same commit 7ae78df; no reason recorded.

## Consequences

- In the default mode the consuming app gets `@nuxt/ui` and Tailwind CSS 4 through the module; an app without
  `@nuxt/ui` or on Tailwind CSS 3 uses `ui: false` (`README.md:267`, `docs/1.getting-started.md:29-30`).
- `test/module.test.ts:105-148` checks that `installModule` is not called with `ui: false`.

## Evidence

- 7ae78df (2025-09-05) "feat: add support for optional @nuxt/ui module and remove customCSS option": adds `ui` and
  `installModule('@nuxt/ui')` to `src/module.ts`, moves `@nuxt/ui` out of the development dependencies, README note
  "@nuxt/ui wird automatisch hinzugefügt"
- `src/module.ts:18-23`, `src/module.ts:146-149`; `README.md:249-251`; `docs/1.getting-started.md:29-30`;
  `docs/4.usage.md:53-54`
- `CLAUDE.md` "Module Dependencies": "@nuxt/ui: All UI components (UButton, UModal, UForm, etc.)"
