# ADR-001: bug.lt is a Nuxt 4 module configured under the `bug` key; its options live in `runtimeConfig.bugLt` and `runtimeConfig.public.bugLt`

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Public API
**Origin:** reconstructed 2026-11-27 from src/module.ts, CLAUDE.md, README.md, docs/2.configuration.md, commits de1090f and a779a27

## Context

A Nuxt module needs a key in `nuxt.config.ts` and a way to hand its options to its runtime parts: the client plugin,
the components and the server handler. The first commit (de1090f, 2025-09-05) settled both and declared Nuxt 4 as the
only supported major version. Since 2026-09 the runtime config paths are also how deployed stages configure the
module ([ADR-015](015-deployed-stages-configure-bug-lt-at-runtime-through-nuxt.md)).

## Decision

- The module declares Nuxt `>=4.0.0` (`src/module.ts:90-92`); in the default `ui: true` mode `@nuxt/ui` 4.8.1 and
  later raises the effective minimum to Nuxt 4.1
  ([ADR-018](018-runtime-dependencies-are-declared-as-caret-ranges-whose.md)).
- Consumers configure it under the `bug` key (`configKey: 'bug'`, `src/module.ts:89`), "not 'bugLt'" (`CLAUDE.md:35`).
- `setup` copies the Linear options into `runtimeConfig.bugLt` (server only) and every other option into
  `runtimeConfig.public.bugLt` (`src/module.ts:154-182`). Runtime code reads the options from there.
- The public names are the components `BugReportButton`, `BugReportModal`, `BugIcon`, `ErrorBoundary`,
  `UserJourneyTimeline`, the composable `useBugReport()` (`src/module.ts:197-235`) and the options type
  `BugReportOptions` (`src/module.ts:249`).

## Rationale

Not documented. `CLAUDE.md:35` states the rule ("Uses `configKey: 'bug'` (not 'bugLt') in Nuxt config") without a
reason.

- [inferred] A short key for the block consumers write by hand, while the runtime config keeps the package-specific
  `bugLt`, so it does not collide with other modules in the shared `runtimeConfig` namespace.
- [inferred] Nuxt 4 only, because the module was written for Nuxt 4 apps: the package description reads "A
  comprehensive Nuxt 4 module for bug reporting", and the README listed "Nuxt 4.0+" as a prerequisite
  (`README.md:322`, "Nuxt 4.1+" since DEV-3107, see ADR-018).

## Rejected alternatives

- **`bugLt` as the config key**: named in `CLAUDE.md:35` as what the key is not; no reason recorded.

## Consequences

- Renaming `bug`, `bugLt`, a component or the composable breaks every consuming app. A stage that sets `NUXT_BUG_LT_*`
  would then be read by nobody and answer every report with 500 (`docs/3.linear.md:63-64`). Such a change is a
  breaking change and is released as a major version
  ([ADR-008](008-versions-changelog-tags-and-npm-releases-are-produced-only.md)).
- A new option has to be copied into one of the two runtime config objects, or stages cannot override it at runtime
  ([ADR-015](015-deployed-stages-configure-bug-lt-at-runtime-through-nuxt.md)); a secret goes only into
  `runtimeConfig.bugLt` ([ADR-002](002-reports-are-filed-by-the-module-s-own-nitro-handler-which.md)).
- `enabled` and `ui` are read in `setup`, at build time (`docs/2.configuration.md:12`).
- `test/module.test.ts:26-34` pins the meta block (name, `configKey`, Nuxt compatibility); `test/module.test.ts:220-256`
  pins the split of the runtime config.

## Evidence

- de1090f (2025-09-05) "first commit": `configKey: 'bug'`, `compatibility.nuxt: '>=4.0.0'`, `runtimeConfig.public.bugLt`
  and `runtimeConfig.bugLt`
- `src/module.ts:86-93`, `src/module.ts:154-182`, `src/module.ts:197-235`, `src/module.ts:249`
- `CLAUDE.md:35`; `README.md:322`; `docs/2.configuration.md:35-37`
- `test/module.test.ts:26-34`, `test/module.test.ts:220-256`
