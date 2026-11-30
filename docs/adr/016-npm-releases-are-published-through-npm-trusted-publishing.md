# ADR-016: npm releases are published through npm Trusted Publishing (OIDC) with provenance from `release.yml`, without an `NPM_TOKEN` and without a fallback to one

**Date:** 2026-11-07 · **Status:** accepted · **Topic:** Release
**Origin:** reconstructed 2026-11-27 from commits f166c7e (PR #7) and 160f4d0, .github/workflows/release.yml, .github/RELEASE_WORKFLOW.md, CLAUDE.md

## Context

semantic-release publishes every release from `release.yml`
([ADR-008](008-versions-changelog-tags-and-npm-releases-are-produced-only.md)). Until 1.6.9 it authenticated with the
organization secret `NPM_TOKEN` for npm and the personal token `GH_TOKEN` for GitHub; GitHub rejected `GH_TOKEN` as
invalid (`EINVALIDGHTOKEN`) since 2026-09. f166c7e (2026-11-07, PR #7) moved both to tokens of the workflow run; the
empty commit 160f4d0 (2026-11-09) released 1.6.10 to prove the path.

## Decision

- npm publishes through Trusted Publishing: npm exchanges the run's GitHub OIDC token for a publish token that expires
  within minutes and signs a provenance statement (`.github/workflows/release.yml:11-13`).
- The Trusted Publisher on npmjs.com is `lenneTech / bug.lt / release.yml`, without an environment
  (`.github/workflows/release.yml:14`, `.github/RELEASE_WORKFLOW.md:29-31`).
- There is no `NPM_TOKEN` in the workflow and no fallback to one (`.github/workflows/release.yml:15-16`).
- semantic-release uses the job's own `GITHUB_TOKEN` with `contents`, `issues` and `pull-requests: write`, plus
  `id-token: write` for OIDC (`.github/workflows/release.yml:18-25`, `.github/workflows/release.yml:59`).
- The release job runs on Node 24 (`.github/workflows/release.yml:32-38`).

## Rationale

`.github/workflows/release.yml:11-20`:

- "exchange this run's GitHub OIDC token for a publish token that expires within minutes, instead of a long-lived
  NPM_TOKEN, and npm signs a provenance statement, because the repository is public."
- "No NPM_TOKEN fallback: @semantic-release/npm would use it whenever the exchange fails and publish without
  provenance."
- "semantic-release runs with the job's own GITHUB_TOKEN (main is unprotected), as its GitHub Actions recipe does,
  instead of the GH_TOKEN personal token, which GitHub rejected as invalid (EINVALIDGHTOKEN) since 2026-09."
- Node 24: "OIDC needs npm >= 11.5.1. […] Node 24's own npm qualifies too, so the publish does not depend on how the
  lockfile hoists npm." (`.github/workflows/release.yml:32-34`)

## Rejected alternatives

- **The long-lived organization secret `NPM_TOKEN`** (until f166c7e): long-lived, and no provenance.
- **`NPM_TOKEN` as a fallback next to OIDC**: a failed exchange would publish silently without provenance.
- **The personal token `GH_TOKEN` for GitHub**: rejected by GitHub as invalid since 2026-09.
- **Node 22**: its npm is older than the 11.5.1 OIDC needs.

## Consequences

- Renaming `release.yml` breaks publishing until the Trusted Publisher entry on npmjs.com is changed too
  (`.github/workflows/release.yml:14-15`, `CLAUDE.md:104`).
- The job needs `id-token: write`; a failed exchange shows as `ENONPMTOKEN` (`.github/RELEASE_WORKFLOW.md:39-41`).
- The job's `GITHUB_TOKEN` pushes the release commit and tag to `main`, which works because `main` is unprotected.
  Protecting `main` needs a new way for the release to push.
- Every published version carries an npm provenance attestation.

## Evidence

- f166c7e (2026-11-07) "ci: publish via npm Trusted Publishing (OIDC) instead of NPM_TOKEN (#7) [skip ci]"
- 160f4d0 (2026-11-09) "fix(release): publish with npm provenance via Trusted Publishing (OIDC)"; `CHANGELOG.md` 1.6.10
- `.github/workflows/release.yml:8-61`; `.github/RELEASE_WORKFLOW.md:22-41`; `CLAUDE.md:104`
