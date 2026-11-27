# ADR-002: Reports are filed by the module's own Nitro handler, which calls the Linear GraphQL API; the Linear API key and target stay in the server runtime config and never reach the browser

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Security
**Origin:** reconstructed 2026-11-27 from src/module.ts, src/runtime/server/api/bug-report.post.ts, CLAUDE.md, README.md, docs/3.linear.md, commit de1090f

## Context

A report carries a screenshot and context from the browser and has to become a Linear issue. Creating issues needs a
Linear API key, which "acts for the whole workspace with the rights of the person who created it"
(`docs/3.linear.md:34-35`). The first commit (de1090f, 2025-09-05) routed every report through a server handler that
the module registers in the consuming app.

## Decision

- The browser posts the report to the module's own Nitro handler (`src/runtime/server/api/bug-report.post.ts`,
  registered in `src/module.ts:240-244`; route per
  [ADR-012](012-the-report-endpoint-defaults-to-bug-lt-report-outside-api.md)). Only the server talks to Linear.
- The server calls the Linear GraphQL API at `https://api.linear.app/graphql` with a fetch-based client written in the
  module (`src/runtime/utils/linearApi.ts:12-18`).
- `linearApiKey`, `linearTeamName` and `linearProjectName` are written only to `runtimeConfig.bugLt`; the public
  runtime config never carries them (`src/module.ts:174-182`). The handler reads them per request with
  `useRuntimeConfig(event)` (`src/runtime/server/api/bug-report.post.ts:7-8`).
- Without an API key the handler answers `500 "Linear API is not configured. Please set linearApiKey."`
  (`src/runtime/server/api/bug-report.post.ts:11-16`).

## Rationale

- `CLAUDE.md:35`: "Runtime config separates client/server data - sensitive Linear API keys stay server-side only."
- `README.md:21`: "Server-Side Sicherheit - API-Keys werden nur server-seitig verwendet" (API keys are used on the
  server only).
- `docs/3.linear.md:19`: "The API key never reaches the browser."
- Writing the client in the module instead of using a Linear SDK: Not documented. [inferred] It needs only a handful of
  queries and mutations (teams, projects, labels, issue, file upload, attachment) and keeps the runtime dependencies
  small.

## Rejected alternatives

- **Calling Linear from the browser** [inferred]: the key would ship in the client bundle, which the quotes above rule
  out.

## Consequences

- Every consuming app has to run a Nitro server; a purely static build has no handler to file reports.
- Every new secret option belongs in `runtimeConfig.bugLt`, never in `runtimeConfig.public.bugLt`.
  `test/module.test.ts:220-256` fails when the Linear values appear in the public config.
- The GraphQL queries follow Linear's schema by hand; a schema change surfaces as "Linear API 400" (`CLAUDE.md:118`).

## Evidence

- de1090f (2025-09-05) "first commit": `src/runtime/server/api/bug-report.post.ts`, `src/runtime/utils/linearApi.ts`,
  the split of `runtimeConfig` in `src/module.ts`
- `src/module.ts:174-182`, `src/module.ts:237-244`; `src/runtime/server/api/bug-report.post.ts:6-16`;
  `src/runtime/utils/linearApi.ts:12-18`
- `CLAUDE.md:35`; `README.md:21`; `docs/3.linear.md:10-19`, `docs/3.linear.md:34-36`
- `test/module.test.ts:220-256`
