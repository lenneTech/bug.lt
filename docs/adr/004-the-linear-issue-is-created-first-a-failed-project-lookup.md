# ADR-004: The Linear issue is created first; a failed project lookup, label, screenshot or attachment upload is logged and skipped and never prevents the issue

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** Linear integration
**Origin:** reconstructed 2026-11-27 from src/runtime/utils/linearApi.ts, CLAUDE.md, commit de1090f

## Context

Filing a report takes several Linear calls: team, project, label, the issue itself, and for every screenshot or
attachment a file upload plus an attachment record, which Linear only accepts after the issue exists
(`CLAUDE.md:94`). Any of these can fail. Since the first commit (de1090f, 2025-09-05) the module treats only the team and
the issue as essential.

## Decision

- The issue is created before any file is uploaded (`src/runtime/utils/linearApi.ts:664-665`).
- A failed project lookup, label lookup or creation, screenshot upload or attachment upload is logged and skipped; the
  report still succeeds with the issue (project `src/runtime/utils/linearApi.ts:643-645`, label
  `src/runtime/utils/linearApi.ts:595-598`, attachments `src/runtime/utils/linearApi.ts:699-701`, screenshot field
  `src/runtime/utils/linearApi.ts:723-725`).
- An unknown team or a failed issue creation fails the report with an error
  (`src/runtime/utils/linearApi.ts:619-627`; `src/runtime/server/api/bug-report.post.ts:37-42`).

## Rationale

- `CLAUDE.md:77`: "Linear API operations are defensive - screenshot/attachment failures don't prevent issue creation."
- Why the issue has priority: Not documented. [inferred] The report text is what the tester typed and cannot be
  recreated; a missing screenshot can be asked for in the issue, a lost report cannot.

## Rejected alternatives

None documented.

## Consequences

- An issue can arrive without its screenshot or without its label; the server log is the only trace of why.
- A new step in the filing flow has to decide which side it is on: essential (fails the report) or optional (logged
  and skipped). Making an optional step fatal contradicts this ADR.
- Files are uploaded only after the issue exists, so a failed issue creation leaves no uploads behind.

## Evidence

- de1090f (2025-09-05) "first commit": "Create the issue first" and the "continuing without" handlers in
  `src/runtime/utils/linearApi.ts`
- `src/runtime/utils/linearApi.ts:601-729`; `src/runtime/server/api/bug-report.post.ts:30-42`
- `CLAUDE.md:77`, `CLAUDE.md:92-95`
