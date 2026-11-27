# ADR-013: bug.lt runs in the browser only: the plugin is client-mode, the `@nuxt/ui` button renders inside `<ClientOnly>`, and capture code must be safe to import during SSR

**Date:** 2026-06-01 · **Status:** accepted · **Topic:** Rendering
**Origin:** reconstructed 2026-11-27 from commits de1090f, 14b8d6b (DEV-2017), b9f4a11 and d03de4e, src/module.ts, src/runtime/components/BugReportButton.vue, src/runtime/utils/networkRequests.ts

## Context

The module adds a floating overlay to every page of apps that render on the server. Its plugin has been client-only
since the first commit (`src/runtime/plugin.client.ts` in de1090f, renamed in 5d400b2). Two later faults came from
server rendering: the `@nuxt/ui` button caused hydration mismatches on every page (DEV-2017, fixed in 14b8d6b,
2026-06-01), and `networkRequests.ts` read `window.fetch` at import time and crashed the SSR of pages that used the
composable (fixed in b9f4a11, 2026-06-24).

## Decision

- The plugin, which starts the console, network and user journey capture, is registered with `mode: 'client'`
  (`src/module.ts:192-195`).
- The `@nuxt/ui` button renders inside `<ClientOnly>` (`src/runtime/components/BugReportButton.vue:81-108`); the modal
  is mounted only on the client, from a click.
- The plain button of `ui: false` renders a plain `<button>`, which hydrates without a mismatch and needs no
  `<ClientOnly>` (`src/runtime/components/plain/BugReportButtonPlain.vue:11-13`).
- Code in the import graph of the components and the composable does not touch `window` or `XMLHttpRequest` at import
  time; capture starts only in the browser (`src/runtime/utils/networkRequests.ts:12-22`,
  `src/runtime/utils/networkRequests.ts:87-88`, `src/runtime/utils/screenshot.ts:17-19`).

## Rationale

- 14b8d6b: "The floating button rendered a Nuxt UI `UButton` (which resolves to a NuxtLink with `to=undefined`) inside
  `<Teleport to="body">` during SSR. On the client this mismatched, logging `Failed to resolve component: RouterLink`
  plus hydration-node-mismatch warnings on every page. The button is a pure client-side UI overlay, so wrap the
  `<Teleport>`/`<UButton>` block in `<ClientOnly>` to skip SSR entirely."
- b9f4a11: "networkRequests.ts read `window.fetch`/`XMLHttpRequest` at module top level, crashing during SSR of any page
  using `useBugReport()` / `<BugReportButton>`. Access is now guarded; monitoring still only wires up client-side."

## Rejected alternatives

- **Server-rendering the `@nuxt/ui` button** (until 14b8d6b): hydration mismatch and a `RouterLink` warning on every
  page.

## Consequences

- The `@nuxt/ui` button appears only after hydration; the server HTML contains none of it.
- New capture code or a new utility imported by the components guards every browser global; an unguarded access
  crashes the SSR of every consuming app.
- Rendering the overlay on the server again is a change of this decision.

## Evidence

- de1090f (2025-09-05) "first commit": `src/runtime/plugin.client.ts`; 5d400b2 (2025-09-05) "refactor: rename
  plugin.client.ts to bug-lt.ts and update plugin registration"
- 14b8d6b (2026-06-01) "fix: bug-report endpoint /api collision (DEV-2114) + BugReportButton hydration (DEV-2017) (#2)"
- b9f4a11 (2026-06-24) "fix: self-contained ui:false mode without @nuxt/ui (#5)"; d03de4e (2026-06-24) "fix: address
  PR review comments (SSR-safe monitoring, FileReader errors)"
- `src/module.ts:192-195`; `src/runtime/components/BugReportButton.vue:81-108`;
  `src/runtime/utils/networkRequests.ts:12-22`; `test/module.test.ts:198-218`
