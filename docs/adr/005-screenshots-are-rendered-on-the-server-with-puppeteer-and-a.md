# ADR-005: Screenshots are rendered on the server with Puppeteer and a system Chrome 111+

**Date:** 2025-09-05 · **Status:** superseded by [ADR-011](011-screenshots-are-captured-in-the-browser-with-modern.md) · **Topic:** Screenshots
**Origin:** reconstructed 2026-11-27 from CLAUDE.md and README.md as of de1090f, commits de1090f, 96c5bae and 13d553a

## Context

A bug report should show what the tester saw. The first commit (de1090f, 2025-09-05) took the screenshot on the server:
the browser posted the page URL, viewport and theme to a module endpoint `/api/screenshot`, which launched a headless
Chrome through Puppeteer, loaded the URL (`page.goto(url, …)`) and returned the image.

## Decision

- Screenshots were rendered by `src/runtime/server/api/screenshot.post.ts` with `puppeteer`, a runtime dependency of the
  module.
- Puppeteer used the Chrome installed on the server, not a bundled one, found through `CHROME_EXECUTABLE_PATH` or
  `CHROME_BIN`; Chrome 111+ was required.
- Since 96c5bae (2025-10-13) an `httpAuth` option (username, password) let the server browser pass HTTP Basic
  Authentication, because it loaded the page as a fresh visitor.

## Rationale

- `CLAUDE.md` as of de1090f: "Uses server-side Puppeteer with system Chrome (not bundled) to support modern CSS features
  like OKLCH colors. Requires Chrome 111+ via `CHROME_EXECUTABLE_PATH` environment variable."
- `README.md` as of de1090f: "Server-Side Screenshots - Vollständige Screenshots mit allen Styles via Puppeteer"
  (complete screenshots with all styles) and "Server-seitige Generierung mit Puppeteer für perfekte Darstellung"
  (server-side generation for a perfect rendering).
- `httpAuth`, README as of 96c5bae: "Screenshots funktionieren auch bei Seiten hinter htaccess" (screenshots also work
  for pages behind htaccess).

## Rejected alternatives

None documented at the time. The client-side capture that replaced it is
[ADR-011](011-screenshots-are-captured-in-the-browser-with-modern.md).

## Consequences

What this approach cost, as the history shows it:

- Every server, CI runner and developer machine needed a Chrome 111+ and its path (`CHROME_EXECUTABLE_PATH`).
- The server browser loaded the URL anew, so it needed credentials of its own for protected stages (`httpAuth`, 96c5bae).
  [inferred] It also rendered the page as a fresh visitor, without the tester's session or in-page state.
- `puppeteer` was the heaviest runtime dependency: replacing it removed about 860 lines from `package-lock.json`
  (13d553a).

## Evidence

- de1090f (2025-09-05) "first commit": `src/runtime/server/api/screenshot.post.ts`, `puppeteer` in `dependencies`,
  route `/api/screenshot` in `src/module.ts`, `CLAUDE.md` "Screenshot Implementation"
- 96c5bae (2025-10-13) "feat: add HTTP Basic Authentication support for screenshot functionality"
- 13d553a (2025-11-27) "feat: Replace Puppeteer with modern-screenshot for client-side captures": deletes the endpoint
  and the dependency
- b4f9356 (2026-03-06): "Remove obsolete Chrome/Puppeteer config entries from .env.example"
