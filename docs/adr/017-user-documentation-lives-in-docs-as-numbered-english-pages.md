# ADR-017: User documentation lives in `docs/` as numbered English pages in the docs.lennetech.app convention and changes in the same pull request as the code

**Date:** 2026-11-25 · **Status:** accepted · **Topic:** Documentation
**Origin:** reconstructed 2026-11-27 from commit 93f156d (PR #8), docs/, .github/workflows/docs-rebuild.yml, .github/pull_request_template.md

## Context

Until 2026-11 the user documentation was the German README. 93f156d (2026-11-25, PR #8) "docs: follow the new docs
convention" added `docs/` as this repository's section of docs.lennetech.app, the shared documentation site of the
lenne.Tech repositories, from the template of that site's build.

## Decision

- User documentation lives in `docs/` as numbered Markdown pages with front matter (`title`, `description`,
  `navigation.icon`): `index.md`, `1.getting-started.md` to `5.what-is-captured.md`. `docs/.navigation.yml` holds the
  section's title, icon and description.
- The pages are English, although the README is German and the module's interface is German
  ([ADR-006](006-the-module-s-user-interface-and-the-generated-linear-issue.md)).
- A push to `main` that touches `docs/**` triggers a rebuild of the site (`.github/workflows/docs-rebuild.yml:8-11`).
  Without the organization secret `LT_DOCS_TRIGGER_TOKEN` the job prints a warning and succeeds
  (`.github/workflows/docs-rebuild.yml:4-5`).
- Every pull request states whether `docs/` matches the change (`.github/pull_request_template.md:1-6`).

## Rationale

Not documented in this repository. The pull request template points to the convention
(`.github/pull_request_template.md:6`: "Convention: https://docs.lennetech.app/contributing"), and the workflow names its
source ("Template from lt-docs (template/.github/workflows/docs-rebuild.yml), see the page "Writing docs"",
`.github/workflows/docs-rebuild.yml:2`). [inferred] One documentation site for all lenne.Tech repositories, maintained
next to the code it describes.

## Rejected alternatives

None documented.

## Consequences

- A change of behavior or configuration updates the matching page in `docs/` in the same pull request.
- Renaming, renumbering or moving the pages changes the navigation of the published site.
- `README.md` and `docs/` describe the same module in two languages and can drift apart; `docs/` is the one the
  convention maintains.

## Evidence

- 93f156d (2026-11-25) "docs: follow the new docs convention (#8)": adds `docs/`, `docs/.navigation.yml`,
  `.github/workflows/docs-rebuild.yml`, `.github/pull_request_template.md`
- `docs/.navigation.yml:1-4`; `docs/index.md`; `.github/workflows/docs-rebuild.yml:1-11`;
  `.github/pull_request_template.md:1-6`
