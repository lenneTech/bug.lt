# Architecture Decision Records

An **ADR** (*Architecture Decision Record*) records one decision: what was open, what was chosen
and above all **why**, with evidence. Code shows what was built, never why it was not built
differently. That is the part that gets lost, and the part that keeps a later change from undoing
a decision by accident.

- **No ADR without evidence.** Every claim carries a source: a commit, `path:line`, a ticket, a
  measurement or a verbatim quote. A reason that is only inferred is marked `[inferred]`.
- **An ADR is superseded, never deleted or rewritten.** A changed decision gets a new ADR with
  `**Supersedes:**`; the old one keeps its text, and only its status becomes
  `superseded by ADR-NNN`.

**Before changing architecture, dependencies, the data model, API contracts, permissions or
infrastructure**, read the table below. A change that contradicts an accepted ADR needs an explicit
order to change it or the developer's explicit approval, and then a new ADR that supersedes the old
one.

This log is versioned with the code: no secrets, credentials or personal data.

## Adding an ADR

1. Take the next free number, open branches included; file name `NNN-short-slug.md` (lowercase,
   hyphens, ASCII). With the lt-dev plugin for Claude Code, `/lt-dev:adr` does this.
2. Header: `# ADR-NNN: One sentence that states the decision`, below it
   `**Date:** YYYY-MM-DD · **Status:** accepted · **Topic:** <topic>`, plus
   `**Supersedes:** [ADR-NNN](NNN-slug.md)` when it replaces one.
3. Sections: Context, Decision, Rationale, Rejected alternatives, Consequences, Evidence.
4. Add it to the table below.

**Not an ADR:** a bug fix without a choice, a measurement without consequence, an intermediate
state, or a feature that follows an existing decision.

## All ADRs

<!-- adr-index:start -->
| No | Date | Decision | Status |
|---|---|---|---|
| [001](001-bug-lt-is-a-nuxt-4-module-configured-under-the-bug-key-its.md) | 2025-09-05 | bug.lt is a Nuxt 4 module configured under the `bug` key; its options live in `runtimeConfig.bugLt` and `runtimeConfig.public.bugLt` | accepted |
| [002](002-reports-are-filed-by-the-module-s-own-nitro-handler-which.md) | 2025-09-05 | Reports are filed by the module's own Nitro handler, which calls the Linear GraphQL API; the Linear API key and target stay in the server runtime config and never reach the browser | accepted |
| [003](003-linear-team-and-project-are-resolved-by-name-or-key-not-by.md) | 2025-09-05 | Linear team and project are resolved by name or key, not by ID, and every report type maps to a fixed team label (`bug`, `feature`, `enhancement`, `other`) that the module creates when it is missing | accepted |
| [004](004-the-linear-issue-is-created-first-a-failed-project-lookup.md) | 2025-09-05 | The Linear issue is created first; a failed project lookup, label, screenshot or attachment upload is logged and skipped and never prevents the issue | accepted |
| [005](005-screenshots-are-rendered-on-the-server-with-puppeteer-and-a.md) | 2025-09-05 | Screenshots are rendered on the server with Puppeteer and a system Chrome 111+ | superseded by [ADR-011](011-screenshots-are-captured-in-the-browser-with-modern.md) |
| [006](006-the-module-s-user-interface-and-the-generated-linear-issue.md) | 2025-09-05 | The module's user interface and the generated Linear issue text are German only | accepted |
| [007](007-tests-run-on-vitest-with-happy-dom-and-nuxt-test-utils-lint.md) | 2025-09-05 | Tests run on Vitest with happy-dom and `@nuxt/test-utils`; lint and code style come from ESLint with `@nuxt/eslint-config` and its stylistic rules, without a separate formatter | accepted |
| [008](008-versions-changelog-tags-and-npm-releases-are-produced-only.md) | 2025-09-05 | Versions, changelog, tags and npm releases are produced only by semantic-release on pushes to `main`, from Conventional Commits; nobody sets a version by hand | accepted |
| [009](009-nuxt-ui-is-the-default-ui-kit-and-the-module-installs-it.md) | 2025-09-05 | `@nuxt/ui` is the default UI kit, and the module installs it itself with `installModule` when `ui: true`, so consumers do not register it | partially superseded by [ADR-019](019-with-ui-true-the-module-declares-nuxt-ui-as-a-module.md) |
| [010](010-captured-context-is-filtered-in-the-browser-auth-headers.md) | 2025-11-24 | Captured context is filtered in the browser: auth headers and secret query parameters are masked, and typed values are not recorded by default and never for sensitive fields | accepted |
| [011](011-screenshots-are-captured-in-the-browser-with-modern.md) | 2025-11-27 | Screenshots are captured in the browser with `modern-screenshot`; the server has no screenshot endpoint and needs no Chrome | accepted |
| [012](012-the-report-endpoint-defaults-to-bug-lt-report-outside-api.md) | 2026-06-01 | The report endpoint defaults to `/_bug-lt/report`, outside `/api/`, and server handler and client read the same configurable `endpoint` value | accepted |
| [013](013-bug-lt-runs-in-the-browser-only-the-plugin-is-client-mode.md) | 2026-06-01 | bug.lt runs in the browser only: the plugin is client-mode, the `@nuxt/ui` button renders inside `<ClientOnly>`, and capture code must be safe to import during SSR | accepted |
| [014](014-ui-false-is-a-second-self-contained-implementation-without.md) | 2026-06-24 | `ui: false` is a second, self-contained implementation without any `#ui` or `@nuxt/ui` import, registered under the same public component and composable names | accepted |
| [015](015-deployed-stages-configure-bug-lt-at-runtime-through-nuxt.md) | 2026-09-11 | Deployed stages configure bug.lt at runtime through `NUXT_BUG_LT_*` and `NUXT_PUBLIC_BUG_LT_*`; `process.env` in `nuxt.config.ts` is for local development only | partially superseded by [ADR-020](020-enabled-is-read-at-runtime-nuxt-public-bug-lt-enabled-and.md) |
| [016](016-npm-releases-are-published-through-npm-trusted-publishing.md) | 2026-11-07 | npm releases are published through npm Trusted Publishing (OIDC) with provenance from `release.yml`, without an `NPM_TOKEN` and without a fallback to one | accepted |
| [017](017-user-documentation-lives-in-docs-as-numbered-english-pages.md) | 2026-11-25 | User documentation lives in `docs/` as numbered English pages in the docs.lennetech.app convention and changes in the same pull request as the code | accepted |
| [018](018-runtime-dependencies-are-declared-as-caret-ranges-whose.md) | 2026-11-27 | Runtime dependencies are declared as caret ranges whose lower bound is the lowest version free of known advisories, not as exact pins | accepted |
| [019](019-with-ui-true-the-module-declares-nuxt-ui-as-a-module.md) | 2026-12-09 | With `ui: true` the module declares `@nuxt/ui` as a module dependency (`moduleDependencies`) instead of installing it in `setup` | accepted |
| [020](020-enabled-is-read-at-runtime-nuxt-public-bug-lt-enabled-and.md) | 2026-12-28 | `enabled` is read at runtime (`NUXT_PUBLIC_BUG_LT_ENABLED`) and switches bug.lt per stage; a stage that is off neither downloads the browser code nor offers the report route | accepted |
<!-- adr-index:end -->
