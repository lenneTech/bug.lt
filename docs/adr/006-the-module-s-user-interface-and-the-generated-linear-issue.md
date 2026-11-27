# ADR-006: The module's user interface and the generated Linear issue text are German only

**Date:** 2025-09-05 · **Status:** accepted · **Topic:** UI
**Origin:** reconstructed 2026-11-27 from CLAUDE.md, README.md, docs/index.md, src/runtime/components, src/runtime/utils/linearApi.ts, commits de1090f and a42cc9b

## Context

The module puts a button, a form and toasts into the consuming app, and it writes the Linear issue the team reads. The
first commit (de1090f, 2025-09-05) made the interface German; a42cc9b (2025-11-27) moved the issue text to German as
well.

## Decision

- The texts of the modal and the form are German, without an i18n layer: "Fehler melden", "Abbrechen", "Senden"
  (`src/runtime/components/BugReportModal.vue:29`, `src/runtime/components/BugReportModal.vue:59-67`), labels and
  validation messages such as "Titel ist erforderlich" (`src/runtime/components/BugReportForm.vue:35`), and the same in
  the plain variants (`src/runtime/components/plain/BugReportModalPlain.vue:65`,
  `src/runtime/components/plain/BugReportModalPlain.vue:132-144`).
- The Linear issue body uses German headings: "Beschreibung", "Erwartetes Verhalten", "Schritte zur Reproduktion",
  "Technische Details" (`src/runtime/utils/linearApi.ts:391-399`, `src/runtime/utils/linearApi.ts:523`), and times are
  formatted `de-DE` (`src/runtime/utils/linearApi.ts:439`, `src/runtime/components/UserJourneyTimeline.vue:69`).
- There is no option to switch the language.
- Exception in the current code: the submit toasts are English ("Success", "Error", "Bug report submitted
  successfully", `src/runtime/composables/useBugReport.ts:50-76`, `src/runtime/composables/useBugReport.plain.ts:76-92`).
  They deviate from this decision; no source says they were meant to.

## Rationale

- `CLAUDE.md:83`: "All UI text is in German as requested for German-only customer base."
- `CHANGELOG.md` 1.0.0: "German language interface for German customers".
- a42cc9b (2025-11-27): "Restructure Linear issue format with German labels and collapsible sections".

## Rejected alternatives

- **Localized interface** (i18n, a language option) [inferred]: not built; the customer base the module serves is
  German-speaking, per the quote above.

## Consequences

- Apps whose users do not read German cannot use the interface as it is; supporting them is a change of this decision,
  not a fix.
- New UI text is written in German, in both UI variants
  ([ADR-014](014-ui-false-is-a-second-self-contained-implementation-without.md)). Translating the English toasts to
  German follows this decision.
- The repository's own documentation is not bound by this: `docs/` and `CLAUDE.md` are English, the README is German
  ([ADR-017](017-user-documentation-lives-in-docs-as-numbered-english-pages.md)).

## Evidence

- de1090f (2025-09-05) "first commit": German form in `src/runtime/components/BugReportForm.vue`, `CLAUDE.md`
  "Internationalization"
- a42cc9b (2025-11-27) "feat: optimize Linear issue formatting and disable noisy user journey events"
- `CLAUDE.md:83`; `README.md:22` ("Deutsche Lokalisierung - Vollständig deutsche Benutzeroberfläche");
  `docs/index.md` ("German user interface"); `CHANGELOG.md` section 1.0.0
