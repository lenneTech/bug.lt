# ADR-010: Captured context is filtered in the browser: auth headers and secret query parameters are masked, and typed values are not recorded by default and never for sensitive fields

**Date:** 2025-11-24 · **Status:** accepted · **Topic:** Privacy
**Origin:** reconstructed 2026-11-27 from src/runtime/utils/networkRequests.ts, src/runtime/utils/userInteractions.ts, docs/5.what-is-captured.md, commits 76c6dbf and a42cc9b

## Context

76c6dbf (2025-11-24) added the user journey and network request capture: the module patches `fetch` and XHR and listens
to clicks, navigation, form and keyboard events, and the report carries all of it into a Linear issue. The traffic of a
signed-in user carries tokens and cookies, and form fields can carry passwords. The same commit introduced the filters
below.

## Decision

The browser filters the captured context before the report is sent:

- The request and response headers `Authorization`, `Cookie`, `Set-Cookie`, `X-API-Key`, `API-Key` and `Token` keep
  their name, their value becomes `[FILTERED]` (`src/runtime/utils/networkRequests.ts:8`,
  `src/runtime/utils/networkRequests.ts:43-58`).
- The query parameters `token`, `apikey`, `api_key`, `secret`, `password` and `pwd` in URLs of the user journey become
  `[FILTERED]` (`src/runtime/utils/userInteractions.ts:87-104`).
- Values typed into fields are not recorded unless `captureInputValues: true` (default `false`, `src/module.ts:122`,
  `src/runtime/utils/userInteractions.ts:17`), and never for password, card, CVV/CVC, token, secret, PIN and SSN fields
  (`src/runtime/utils/userInteractions.ts:50-85`, `src/runtime/utils/userInteractions.ts:260`,
  `src/runtime/utils/userInteractions.ts:285`).
- Request and response bodies are cut at 1000 characters (`src/runtime/utils/networkRequests.ts:61-65`); requests for
  static files are not recorded (`src/runtime/utils/networkRequests.ts:30-34`).

## Rationale

Not documented. 76c6dbf lists the new capture features without a reason for the filters, and
`docs/5.what-is-captured.md:44-48` describes what is filtered. [inferred] The report becomes a Linear issue that
everyone in the team can read, and the credentials of the person who reported it must not end up there.

## Rejected alternatives

None documented.

## Consequences

- Known gap, documented in `docs/5.what-is-captured.md:50-53`: request and response bodies and the URLs of network
  requests are not filtered. A sign-in request goes into the report with its body, a response that carries a token with
  that token; apps that send credentials or personal data in bodies switch `enableNetworkRequests` off. The Angular
  counterpart in `@lenne.tech/ng-base/bug` never records the bodies of auth endpoints.
- A change that filters more tightens this decision. A change that records more (a header from the list, typed values
  by default, sensitive fields) contradicts it.
- A new capture source (storage, cookies, more events) needs its own filter before it is sent.
- No test pins the filter lists; `test/module.test.ts:63` pins only the default `captureInputValues: false`.

## Evidence

- 76c6dbf (2025-11-24) "feat: Implement user journey tracking and bug reporting enhancements": adds
  `src/runtime/utils/networkRequests.ts` and `src/runtime/utils/userInteractions.ts` with the filters
- `src/runtime/utils/networkRequests.ts:8`, `src/runtime/utils/networkRequests.ts:43-65`;
  `src/runtime/utils/userInteractions.ts:17`, `src/runtime/utils/userInteractions.ts:50-104`; `src/module.ts:122`
- `docs/5.what-is-captured.md:42-53`
