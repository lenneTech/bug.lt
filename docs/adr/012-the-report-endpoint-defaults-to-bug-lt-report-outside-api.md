# ADR-012: The report endpoint defaults to `/_bug-lt/report`, outside `/api/`, and server handler and client read the same configurable `endpoint` value

**Date:** 2026-06-01 · **Status:** accepted · **Topic:** API
**Origin:** reconstructed 2026-11-27 from commit 14b8d6b (DEV-2114), src/module.ts, README.md, docs/2.configuration.md, test/module.test.ts

## Context

The module's handler was registered at `/api/bug-report`, and the composable posted there. Consuming Nuxt apps very
often forward every `/api/**` request to a separate backend with a Nitro `routeRules` proxy, which swallowed the report
before the module's handler could run (DEV-2114). 14b8d6b (2026-06-01, released as 1.6.7) moved the default.

## Decision

- The report endpoint is the module option `endpoint`, default `/_bug-lt/report`, outside `/api/` and in Nuxt's
  internal `_` prefix style (`src/module.ts:25-35`, `src/module.ts:98-99`).
- The server handler is registered with exactly that route (`src/module.ts:237-244`).
- The client reads the same value from `runtimeConfig.public.bugLt.endpoint`, with a fallback that must equal the module
  default (`src/runtime/composables/useBugReport.ts:9`, `src/runtime/composables/useBugReport.ts:41-44`; the same in
  `src/runtime/composables/useBugReport.plain.ts:14`, `src/runtime/composables/useBugReport.plain.ts:65-68`).

## Rationale

14b8d6b body: "Consuming Nuxt apps very commonly proxy all `/api/**` requests to a separate backend via Nitro
`routeRules`. That catch-all swallowed `/api/bug-report` and forwarded it to the backend (404), so bug.lt's own server
handler never ran on built/deployed apps." The comment in `src/module.ts:28-32` repeats it: "Keep the default outside
`/api` (Nuxt-internal `_`-prefix style) unless you have a dedicated rule for it."

## Rejected alternatives

- **`/api/bug-report`** (the route until 1.6.6): swallowed by `/api/**` proxies of the consuming app, see above.

## Consequences

- Moving the default back under `/api/` breaks every app with an `/api/**` proxy.
- Server and client must never get the route from different places; a new caller of the endpoint reads
  `runtimeConfig.public.bugLt.endpoint`.
- An app that changes `endpoint` has to keep it clear of its own proxies (`docs/2.configuration.md:43-44`).
- `test/module.test.ts:172-196` checks that the handler is registered at `/_bug-lt/report`.

## Evidence

- 14b8d6b (2026-06-01) "fix: bug-report endpoint /api collision (DEV-2114) + BugReportButton hydration (DEV-2017) (#2)"
- `src/module.ts:25-35`, `src/module.ts:98-99`, `src/module.ts:157`, `src/module.ts:237-244`;
  `src/runtime/composables/useBugReport.ts:9`, `src/runtime/composables/useBugReport.ts:41-44`
- `README.md:296-303`; `docs/2.configuration.md:39-44`; `test/module.test.ts:172-196`
