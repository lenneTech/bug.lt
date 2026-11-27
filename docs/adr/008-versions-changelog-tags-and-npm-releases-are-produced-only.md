# ADR-008: Versions, changelog, tags and npm releases are produced only by semantic-release on pushes to `main`, from Conventional Commits; nobody sets a version by hand

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Release
**Origin:** reconstructed 2026-11-27 from .releaserc.json, .github/workflows/release.yml, .github/RELEASE_WORKFLOW.md, CONTRIBUTING.md, CLAUDE.md, commits de1090f and 0f58eb3

## Context

The module is published to npm as `@lenne.tech/bug.lt`. The first commit (de1090f, 2025-09-05) shipped two release
paths side by side: a "Manual Release" workflow that took a version as input, ran `npm version` and `npm publish`, and a
semantic-release workflow. 0f58eb3 (the same day) removed the manual path.

## Decision

- A release happens on every push to `main` that contains a releasing commit; `.github/workflows/release.yml` installs,
  builds, lints, tests and runs `npx semantic-release`.
- Conventional Commits decide the version (`.releaserc.json`, preset `conventionalcommits`): `feat` minor; `fix`,
  `perf`, `refactor`, `style`, `revert` and `docs(README)` patch; `BREAKING CHANGE` major; scope `no-release` and every
  other type (`docs`, `chore`, `ci`, `test`, …) no release.
- semantic-release writes `CHANGELOG.md`, publishes to npm, commits `chore(release): 🔖 <version> [skip ci]` with
  `CHANGELOG.md`, `package.json` and `package-lock.json`, tags `v<version>` and creates the GitHub release.
- Only `main` releases (`.releaserc.json` `branches: ["main"]`); there are no pre-release channels.
- Nobody sets a version by hand: no `npm version`, no hand-made tags.

## Rationale

Not documented. 0f58eb3 says what changed ("simplify release workflow by removing manual version input and unnecessary
steps"), not why. [inferred] The version follows from the commits, so a release cannot forget the changelog or pick a
wrong bump, and merging to `main` is the only step a release needs.

## Rejected alternatives

- **Manual release workflow** (`workflow_dispatch` with a version input, `npm version`, `npm publish`, a hand-made tag
  and GitHub release): shipped in de1090f, removed in 0f58eb3.

## Consequences

- The commit type is part of the release: a breaking change to the public API
  ([ADR-001](001-bug-lt-is-a-nuxt-4-module-configured-under-the-bug-key-its.md)) needs `BREAKING CHANGE`, or consumers
  get it as a minor or patch.
- How the release authenticates to npm and GitHub is
  [ADR-016](016-npm-releases-are-published-through-npm-trusted-publishing.md).
- Some docs still describe the removed path: `CLAUDE.md:62` lists `npm version patch` / `git push origin --tags`, and
  `CONTRIBUTING.md:46` and `CONTRIBUTING.md:72-74` mention a "Manual Release" workflow and `beta`/`alpha` branches that
  `.releaserc.json` does not configure. What runs is `release.yml` and `.releaserc.json`.

## Evidence

- de1090f (2025-09-05) "first commit": `.releaserc.json`, `.github/workflows/release.yml` ("Manual Release"),
  `.github/workflows/semantic-release.yml`
- 0f58eb3 (2025-09-05) "refactor: simplify release workflow by removing manual version input and unnecessary steps":
  deletes `ci.yml` and `semantic-release.yml`, turns `release.yml` into the semantic-release run on push to `main`
- `.releaserc.json`; `.github/workflows/release.yml`; `.github/RELEASE_WORKFLOW.md` "Ablauf"; `CLAUDE.md:99-104`;
  `CONTRIBUTING.md` "Commit Message Format"
