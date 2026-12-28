# ADR-020: `enabled` is read at runtime (`NUXT_PUBLIC_BUG_LT_ENABLED`) and switches bug.lt per stage; a stage that is off neither downloads the browser code nor offers the report route

**Date:** 2026-12-28 · **Status:** accepted · **Topic:** Configuration
**Supersedes:** [ADR-015](015-deployed-stages-configure-bug-lt-at-runtime-through-nuxt.md) (partially)
**Origin:** maintainer order, 2026-12-28

## Context

A project may want bug.lt on its development and test stages but not on production, from one image. ADR-015 left
`enabled` a build-time flag and offered only `NUXT_PUBLIC_BUG_LT_AUTO_SHOW=false`, which hides the button. The rest kept
running: every visitor downloaded the browser code and had console, network and user journey recorded, and the report
route stayed reachable. Consuming projects started to work around this with modules and middleware of their own.

## Decision

- `runtimeConfig.public.bugLt.enabled` decides per stage, `NUXT_PUBLIC_BUG_LT_ENABLED` sets it. Only a real `true` counts
  (`isBugLtEnabled`, `src/runtime/utils/enabled.ts`).
- The plugins (`src/runtime/plugins/bug-lt.ts`, `bug-lt.plain.ts`) only read the switch and import the setup
  (`src/runtime/setup/`) dynamically. A `build:manifest` hook in `src/module.ts` keeps Nuxt from prefetching that chunk.
- A stage that is off records nothing, renders no button, opens no form, and its report route answers 404.
- A default the app sets in `runtimeConfig.public.bugLt.enabled` wins over the module's `true`, so an app can ship
  switched off. `bug: { enabled: false }` still leaves the module out of the build.

## Rationale

- One image serves all stages, so only a runtime value can tell them apart (the reason behind ADR-015 itself).
- Measured in two built apps on 2026-12-28: a switched-off stage no longer downloads the setup chunk, 59 KB with
  `ui: false` and 296 KB with `ui: true` inside `<UApp>` (uncompressed, Nuxt 4.7.1, @nuxt/ui 4.13.3).
- A mistyped value must not start recording on a stage that was meant to be off.

## Rejected alternatives

- **`NUXT_PUBLIC_BUG_LT_AUTO_SHOW=false` as the switch**: hides the button only; code, recording and route stay.
- **Static imports in the plugin behind an `if`**: nothing runs, but every page still downloads the code.
- **`enabled` in the `bug` block from `process.env`**: read at build time, see ADR-015.

## Consequences

- Nothing from `setup/`, `components/` or the recorders may be imported statically into the plugins, otherwise every page
  downloads the module again.
- With the module on, its setup is one more request, and the app waits for it before it mounts. A chunk that fails to
  load is logged and the app starts without bug.lt.
- The paths of the setup files are part of the `build:manifest` filter (`SETUP_CHUNK`); renaming them needs both changed.

## Evidence

- `src/module.ts` (`SETUP_CHUNK`, `appConfig?.enabled ?? true`), `src/runtime/server/api/bug-report.post.ts`
- `test/plugins/bug-lt.test.ts`, `test/module.test.ts`, `test/server/api/bug-report.test.ts`,
  `test/runtimeSwitch.test.ts`
- `docs/3.linear.md`, "Switching it per stage"
