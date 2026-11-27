# ADR-018: Runtime dependencies are declared as caret ranges whose lower bound is the lowest version free of known advisories, not as exact pins

**Date:** 2026-11-27 · **Status:** accepted · **Topic:** Dependencies
**Origin:** DEV-3107, decided by the developer

## Context

Since the first commit (de1090f) every runtime dependency in `package.json` was pinned to an exact version. Up to
1.6.10 that was `@nuxt/kit` 4.2.1, `@nuxt/ui` 4.2.1, `modern-screenshot` 4.6.7 and `zod` 4.1.13. These dependencies
are installed into every consuming project. When GHSA-gj2h-2fpw-fhv9 (moderate, fixed in `@nuxt/ui` 4.8.1) was
published, every consumer inherited the vulnerable nested copy of `@nuxt/ui` 4.2.1. `npm audit` could only offer a
downgrade to bug.lt 1.0.2, a breaking change. The consumers could not fix the finding themselves; only a new bug.lt
release could. Most consumers also had `@nuxt/ui` 4.5 to 4.12 installed directly, so the exact pin put a second copy
into their tree. `zod` 4.1.13 turned out to be affected by GHSA-mrhx-c7xc-m3w5 (high, fixed in 4.6.6) in the same way.

## Decision

- Every entry in `dependencies` is a caret range (`^x.y.z`), never an exact version and never `latest`.
- The lower bound is at least the lowest version free of the known advisories for that package. Today that is
  `@nuxt/ui` `^4.8.1` and `zod` `^4.6.6`, plus `@nuxt/kit` `^4.2.1` and `modern-screenshot` `^4.6.7`.
- The lower bound stays as low as the module works with, so consumers on any compatible version share one copy.
  A raised lower bound is verified against that version, not only against the version the lockfile resolves to.
- `@nuxt/ui` stays a regular dependency (not a peer dependency), so `installModule('@nuxt/ui')` keeps working for
  consumers that do not install it themselves ([ADR-009](009-nuxt-ui-is-the-default-ui-kit-and-the-module-installs-it.md)).
- `test/dependencies.test.ts` enforces both rules; an advisory that raises a lower bound adds its package there.
- `devDependencies` are not covered by this decision; they never reach consumers.

## Rationale

From DEV-3107: a range "würde verhindern, dass sich derselbe Vorgang beim nächsten Advisory wiederholt" (would prevent
the same thing from happening again with the next advisory). With a range, a consumer picks up the next patched
version with its own `npm update`/`pnpm update`, without waiting for a bug.lt release. A consumer whose own version
satisfies the range can share a single copy with the module. The fix ships as a patch release, so consumers that track
`latest` or `^1.6` receive it without any change on their side; the one group it breaks is described under
Consequences.

## Rejected alternatives

- **`@nuxt/ui` as an optional peer dependency**: would rule out a second copy for good, and `ui: false` consumers
  ([ADR-014](014-ui-false-is-a-second-self-contained-implementation-without.md)) would no longer install `@nuxt/ui`
  at all. Rejected because it breaks consumers that use `ui: true` without installing `@nuxt/ui` themselves, and
  consumers below 4.8.1 would get a peer conflict. A security fix would then need a major release.
- **Bump the exact pin (to 4.13.1)**: the smallest change, but the next advisory repeats the same release cycle,
  and consumers on 4.11 or 4.12 would keep a second copy.

## Consequences

- `ui: false` consumers still install `@nuxt/ui` as a package (it is not registered as a module); their `npm audit`
  still sees it.
- bug.lt's own tests run against the lockfile version (4.13.1); the lower bound 4.8.1 was verified once by a full
  build, lint, test and typecheck run against `@nuxt/ui` 4.8.1. A change that needs a newer `@nuxt/ui` API raises the
  lower bound in the same commit.
- `@nuxt/ui` 4.13.1 needs `@nuxt/kit` ^4.6.4 and, through its optional peers, `vite` ^8. The `nuxt` and
  `@nuxt/schema` devDependencies moved to 4.7.0 for that reason.
- `@nuxt/ui` 4.7 and later declares `compatibility.nuxt: '>=4.1.0'` (4.2.1 declared `>=4.0.0`), and no patched
  `@nuxt/ui` supports Nuxt 4.0. An app on Nuxt 4.0.x in the default `ui: true` mode that does not install `@nuxt/ui`
  itself cannot build with this version: Nuxt disables `@nuxt/ui` as incompatible, so the `#ui` imports fail. Such an
  app upgrades Nuxt or stays on bug.lt 1.6.10. The developer chose a patch release anyway (DEV-3107, review): every
  known consumer runs Nuxt 4.3 or newer, and a major release would hold the security fix back from consumers on `^1.6`.
  The documented minimum is Nuxt 4.1 (`README.md`, `docs/index.md`).

## Evidence

- fef2194 fix(deps): declare runtime dependencies as ranges, require @nuxt/ui >= 4.8.1
- 5471f0d fix(deps): require zod >= 4.6.6 (GHSA-mrhx-c7xc-m3w5)
- `package.json` `dependencies`, `test/dependencies.test.ts`
- `npm audit` on 1.6.10: `@nuxt/ui <4.8.1` GHSA-gj2h-2fpw-fhv9, `zod <4.6.6` GHSA-mrhx-c7xc-m3w5; both gone after the change
- Ticket DEV-3107, decision question F1 (options: range ^4.8.1, optional peer dependency, exact 4.13.1; answer: range)
