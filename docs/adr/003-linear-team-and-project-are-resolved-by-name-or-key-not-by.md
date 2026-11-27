# ADR-003: Linear team and project are resolved by name or key, not by ID, and every report type maps to a fixed team label (`bug`, `feature`, `enhancement`, `other`) that the module creates when it is missing

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Linear integration
**Origin:** reconstructed 2026-11-27 from src/runtime/utils/linearApi.ts, CLAUDE.md, README.md, docs/3.linear.md, commit de1090f

## Context

A report has to land in a team (and optionally a project) of the consumer's Linear workspace, and it should be
filterable by its type (bug, feature, enhancement, other). Since the first commit (de1090f, 2025-09-05) the module
resolves the target itself and manages one label per type.

## Decision

- `linearTeamName` is matched case-insensitively against the team's name or its key; an unknown team fails the report
  with the list of available teams (`src/runtime/utils/linearApi.ts:607-627`).
- `linearProjectName` is optional and matched by name; an unknown project is skipped
  ([ADR-004](004-the-linear-issue-is-created-first-a-failed-project-lookup.md)).
- Each report type maps to a fixed label name and color: `bug` #f87171, `feature` #60a5fa, `enhancement` #34d399,
  `other` #a78bfa (`src/runtime/utils/linearApi.ts:554-559`). The module looks the label up in the team and creates it
  when it is missing (`src/runtime/utils/linearApi.ts:561-599`).

## Rationale

Not documented. `CLAUDE.md:30` records the choice ("Team/Project resolution by name instead of UUIDs"), the README and
`docs/3.linear.md:13-14` describe it, none gives the reason.

- [inferred] A project configures bug.lt with values a person can read and type (`NUXT_LINEAR_TEAM_NAME=<team name or
  key>`, `docs/1.getting-started.md:39`), without looking up UUIDs in the Linear API first.
- [inferred] Creating missing labels lets a new team receive reports without manual setup in Linear.

## Rejected alternatives

- **Team and project by UUID**: named in `CLAUDE.md:30` as what the module does not use ("instead of UUIDs"); no reason
  recorded.

## Consequences

- Renaming a team in Linear breaks every app configured with its old name (an app configured with the team key keeps
  working); a renamed project is skipped without an error
  ([ADR-004](004-the-linear-issue-is-created-first-a-failed-project-lookup.md)).
- Every report costs extra API calls: teams, projects and the team's labels are fetched per report.
- Labels are matched by name: changing a label name creates a new label in every team that receives a report, and the
  old one stays; a changed color applies only to labels created afterwards.
- Label operations are scoped to the team and need its `teamId` (`CLAUDE.md:97`).

## Evidence

- de1090f (2025-09-05) "first commit": `typeToLabelMapping`, `findOrCreateLabel` and the team/project resolution in
  `src/runtime/utils/linearApi.ts`
- `src/runtime/utils/linearApi.ts:554-599`, `src/runtime/utils/linearApi.ts:607-646`
- `CLAUDE.md:30`, `CLAUDE.md:85-89`, `CLAUDE.md:94-97`; `README.md` "Automatische Label-Verwaltung";
  `docs/3.linear.md:13-14`, `docs/3.linear.md:21-30`
