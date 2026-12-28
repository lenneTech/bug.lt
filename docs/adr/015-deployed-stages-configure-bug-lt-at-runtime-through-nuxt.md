# ADR-015: Deployed stages configure bug.lt at runtime through `NUXT_BUG_LT_*` and `NUXT_PUBLIC_BUG_LT_*`; `process.env` in `nuxt.config.ts` is for local development only

**Date:** 2026-09-11 · **Status:** partially superseded by [ADR-020](020-enabled-is-read-at-runtime-nuxt-public-bug-lt-enabled-and.md) · **Topic:** Configuration
**Origin:** reconstructed 2026-11-27 from commits a779a27 and b4f9356, README.md, docs/1.getting-started.md, docs/3.linear.md

## Context

The README showed one way to pass the Linear credentials: `process.env.NUXT_LINEAR_*` in the consumer's
`nuxt.config.ts` (names since b4f9356, 2026-03-06; before that `LINEAR_*`). That value is read when the app is built. In
container builds the secrets are injected only at runtime, so the module ended up in the image without a key, and every
report answered 500, but only once someone reported a bug. a779a27 (2026-09-11) documented the runtime path; it was found
in a consuming project (DEV-3207) whose production stage kept the old variable names for two months after the project
had switched to `NUXT_BUG_LT_*`.

## Decision

- On deployed stages the Linear values are environment variables of the stage, which Nitro maps onto
  `runtimeConfig.bugLt` at runtime: `NUXT_BUG_LT_LINEAR_API_KEY`, `NUXT_BUG_LT_LINEAR_TEAM_NAME`,
  `NUXT_BUG_LT_LINEAR_PROJECT_NAME` (`docs/3.linear.md:45-53`). The `bug` block in `nuxt.config.ts` then carries no
  `linearApiKey`; the handler reads the values per request
  ([ADR-002](002-reports-are-filed-by-the-module-s-own-nitro-handler-which.md)).
- Public options change per stage through `NUXT_PUBLIC_BUG_LT_*`; `NUXT_PUBLIC_BUG_LT_AUTO_SHOW=false` hides the button
  without a rebuild (`docs/2.configuration.md:35-37`, `docs/3.linear.md:60-62`).
- `process.env` in `nuxt.config.ts` is the path for local development only (`docs/1.getting-started.md:32-53`).
- `enabled` is a build-time flag and is not used to switch the module per stage.
- `NUXT_BUG_LT_LINEAR_API_KEY` is stored as a secret on every stage, never in the repository or the build
  (`docs/3.linear.md:34-36`).

## Rationale

- `docs/3.linear.md:40-43`: "`process.env` in `nuxt.config.ts` is read at **build time**. A container build (Docker, CI)
  usually does not have the secrets, they are injected at **runtime**. The module then ends up in the image without
  credentials, and every report answers `500 "Linear API is not configured. Please set linearApiKey."`, but only when
  somebody reports a bug. Until then everything looks healthy."
- a779a27 body: the path that works on a deployed stage "stand nirgends" (was documented nowhere), and the two traps
  "die uns Zeit gekostet haben" (that cost us time).

## Rejected alternatives

- **Credentials via `process.env` in `nuxt.config.ts` on deployed stages**: empty in container builds, see above.
- **`enabled: process.env.SOMETHING !== 'production'` to switch the module per stage**: "is evaluated against an empty
  variable in a container build and is always `true`" (`docs/3.linear.md:60-61`).

## Consequences

- The `runtimeConfig.bugLt` paths are a contract with every deployed stage
  ([ADR-001](001-bug-lt-is-a-nuxt-4-module-configured-under-the-bug-key-its.md)). Reading the credentials in `setup` or
  from `process.env` instead of from the runtime config per request breaks every stage that follows this ADR.
- Renaming variables has to happen on every stage: "A stage with the old names is read by nobody, reports nothing, and
  answers the 500 above" (`docs/3.linear.md:63-64`).
- The module does not tell at start-up that the key is missing; the 500 appears with the first report.

## Evidence

- a779a27 (2026-09-11) "docs: Laufzeit-Env-Variablen für deployte Stages dokumentieren" (document runtime environment
  variables for deployed stages)
- b4f9356 (2026-03-06) "refactor: migrate env vars to NUXT_ prefix convention"
- `README.md:105-141`; `docs/1.getting-started.md:32-55`; `docs/2.configuration.md:35-37`; `docs/3.linear.md:32-64`;
  `src/runtime/server/api/bug-report.post.ts:7-16`
