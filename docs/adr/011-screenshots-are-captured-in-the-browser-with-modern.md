# ADR-011: Screenshots are captured in the browser with `modern-screenshot`; the server has no screenshot endpoint and needs no Chrome

**Date:** 2025-11-27 · **Status:** accepted · **Topic:** Screenshots
**Supersedes:** [ADR-005](005-screenshots-are-rendered-on-the-server-with-puppeteer-and-a.md)
**Origin:** reconstructed 2026-11-27 from commit 13d553a, src/runtime/utils/screenshot.ts, CLAUDE.md, README.md

## Context

Until 1.3.0 the screenshot was rendered on the server by Puppeteer with a system Chrome
([ADR-005](005-screenshots-are-rendered-on-the-server-with-puppeteer-and-a.md)), which needed Chrome 111+ on every
server and its own HTTP Basic credentials for protected stages. 13d553a (2025-11-27, released as 1.4.0) moved the
capture into the browser.

## Decision

- The screenshot is taken in the tester's browser by `captureScreenshot` with `domToPng` from `modern-screenshot`
  (`src/runtime/utils/screenshot.ts:1`, `src/runtime/utils/screenshot.ts:13-58`): the visible viewport at the current
  scroll position (`features.restoreScrollPosition: true`), with a background that follows light or dark mode.
- The server has no screenshot endpoint and needs no browser: `/api/screenshot`, `puppeteer`, `CHROME_EXECUTABLE_PATH`
  and the `httpAuth` option are gone.
- The image travels as a PNG data URL in the report; the server only uploads it to Linear as an attachment
  ([ADR-004](004-the-linear-issue-is-created-first-a-failed-project-lookup.md)).

## Rationale

- 13d553a body: "Remove server-side screenshot API and Puppeteer dependency. Implement lightweight client-side screenshot
  capture using modern-screenshot library for better performance and simpler architecture."
- `CLAUDE.md:21`: "Uses client-side `modern-screenshot` library for DOM-to-PNG capture. No server or Chrome required."
- `docs/index.md`: "Screenshots in the browser with `modern-screenshot`, no Chrome or Puppeteer on the server".

## Rejected alternatives

- **Server-side rendering with Puppeteer and a system Chrome**
  ([ADR-005](005-screenshots-are-rendered-on-the-server-with-puppeteer-and-a.md)): Chrome 111+ on every server and
  machine, credentials of its own for protected stages (`httpAuth`), and the heaviest runtime dependency (13d553a removes
  about 860 lines from `package-lock.json`).

## Consequences

- The screenshot is a re-rendering of the DOM, not a pixel copy: "Some external images may fail due to CORS - the
  library uses placeholders for failed images" (`CLAUDE.md:116`).
- It shows the page as the tester sees it, with the tester's session and in-page state, and it costs the server nothing.
- The report payload grows by the PNG data URL.
- Bringing a server-side browser back revives the costs listed under Rejected alternatives and needs a new ADR.

## Evidence

- 13d553a (2025-11-27) "feat: Replace Puppeteer with modern-screenshot for client-side captures": deletes
  `src/runtime/server/api/screenshot.post.ts` and the `httpAuth` option, replaces `puppeteer` with `modern-screenshot`
- `src/runtime/utils/screenshot.ts:1-58`
- `CLAUDE.md:21`, `CLAUDE.md:109`, `CLAUDE.md:116`; `README.md` "Screenshot-Funktionalität"; `docs/index.md`;
  `docs/5.what-is-captured.md` "Screenshot"; `CHANGELOG.md` 1.4.0
