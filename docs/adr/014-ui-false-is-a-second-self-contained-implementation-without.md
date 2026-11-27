# ADR-014: `ui: false` is a second, self-contained implementation without any `#ui` or `@nuxt/ui` import, registered under the same public component and composable names

**Date:** 2026-06-24 · **Status:** accepted · **Topic:** UI
**Origin:** reconstructed 2026-11-27 from commit b9f4a11 (GitHub issue #5, PR #6), src/module.ts, README.md, docs/4.usage.md, test/module.test.ts

## Context

Since 7ae78df `ui: false` skipped installing `@nuxt/ui`
([ADR-009](009-nuxt-ui-is-the-default-ui-kit-and-the-module-installs-it.md)), but the composable still imported `#ui`
unconditionally. Every build without `@nuxt/ui` failed with "Rollup failed to resolve import
#ui/composables/useOverlay" (GitHub issue #5), so `ui: false` did not work in projects on Tailwind CSS 3 or without
`@nuxt/ui`. b9f4a11 (2026-06-24, PR #6, released as 1.6.9) added a second implementation.

## Decision

- `src/module.ts` branches once on `options.ui` and registers either the `@nuxt/ui` based or the plain plugin,
  components and composable (`src/module.ts:184-235`).
- The plain variant has no `#ui` or `@nuxt/ui` import at all: `src/runtime/components/plain/*`,
  `src/runtime/composables/useBugReport.plain.ts` (mounts its own modal, shows its own toasts),
  `src/runtime/plugins/bug-lt.plain.ts` and `src/runtime/utils/plainToast.ts` (a DOM toast without dependencies). Styles
  are scoped CSS, icons inline SVG or PNG.
- Both modes register the same public names: `BugReportButton`, `BugReportModal`, `UserJourneyTimeline` and
  `useBugReport`; `BugIcon` and `ErrorBoundary` are shared and free of `@nuxt/ui`.
- `buttonIcon` is not supported in the plain mode, because no icon framework is included (`README.md:269`,
  `docs/4.usage.md:70-71`).

## Rationale

b9f4a11 body:

- "This made `ui: false` unusable in Tailwind v3 / non-@nuxt/ui projects."
- "Ship a fully self-contained runtime variant for `ui: false` that has no `#ui` / `@nuxt/ui` import at all"
- "ui: true path is unchanged (zero behaviour change)."

`README.md:267`: the plain mode lets projects on Tailwind CSS 3 or without Tailwind use bug.lt "ohne vorher auf
`@nuxt/ui` / Tailwind v4 migrieren zu müssen" (without having to migrate to `@nuxt/ui` / Tailwind 4 first).

## Rejected alternatives

- **`ui: false` only skips installing `@nuxt/ui` and reuses the `@nuxt/ui` components** (the state from 7ae78df to
  b9f4a11): the build fails in every project without `@nuxt/ui`.
- **Requiring consumers to migrate to `@nuxt/ui` and Tailwind CSS 4**: what the plain mode exists to avoid
  (`README.md:267`).

## Consequences

- Every UI change is made twice, in the `@nuxt/ui` component and in its plain twin, with the same German texts
  ([ADR-006](006-the-module-s-user-interface-and-the-generated-linear-issue.md)).
- A plain file, and every file shared by both modes, must never import `#ui` or `@nuxt/ui`. No test checks that;
  `test/module.test.ts:105-148` checks which files are registered and that `installModule` is not called.
- A new public component or composable needs both variants under one name, or the two modes stop being
  interchangeable.

## Evidence

- b9f4a11 (2026-06-24) "fix: self-contained ui:false mode without @nuxt/ui (#5)"; d03de4e and 6322bed (2026-06-24),
  the two review rounds of PR #6; 18e5e98 (2026-06-26) merges PR #6
- `src/module.ts:184-235`; `src/runtime/composables/useBugReport.plain.ts`; `src/runtime/utils/plainToast.ts`
- `README.md:253-269`; `docs/4.usage.md:49-71`; `test/module.test.ts:105-148`
