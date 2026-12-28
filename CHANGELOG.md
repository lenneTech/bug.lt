# Changelog

All notable changes to this project will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/) and uses [Conventional Commits](https://conventionalcommits.org/).

## [1.7.0](https://github.com/lenneTech/bug.lt/compare/v1.6.11...v1.7.0) (2026-12-28)

### 🚀 Features

* switch bug.lt on and off per stage at runtime ([bb45b17](https://github.com/lenneTech/bug.lt/commit/bb45b17ae39b7f37f97b92154321a365a1f67cb0))

### 👷 CI/CD

* docs rebuild reads the GitLab host from an organization secret ([4605830](https://github.com/lenneTech/bug.lt/commit/4605830aab3515b4c169ec545d0cffac891ca4da))

## [1.6.11](https://github.com/lenneTech/bug.lt/compare/v1.6.10...v1.6.11) (2026-12-10)

### 🐛 Bug Fixes

* announce a failed submit to screen readers and keep the focus in the dialog ([5998aa2](https://github.com/lenneTech/bug.lt/commit/5998aa2c2136e39fc300a2dd5dd47e48eee80b06))
* declare @nuxt/ui as a module dependency instead of installing it ([b7e554a](https://github.com/lenneTech/bug.lt/commit/b7e554a7a1d9961818c91a78500345480d026db6))
* **deps:** declare runtime dependencies as ranges, require @nuxt/ui >= 4.8.1 ([fef2194](https://github.com/lenneTech/bug.lt/commit/fef2194e99ed2530b2df3b140c7e04841f6c6027))
* **deps:** require zod >= 4.6.6 (GHSA-mrhx-c7xc-m3w5) ([5471f0d](https://github.com/lenneTech/bug.lt/commit/5471f0d28d6b25908120d503bd67b13f128cdf7a))
* keep the report modal open when submitting fails ([05c3f8b](https://github.com/lenneTech/bug.lt/commit/05c3f8bd64fc83af7d7116641d7f9198689115ab))
* label the hidden attachment file input ([0779a01](https://github.com/lenneTech/bug.lt/commit/0779a01d718db0e81c03574d1afad6693c57d557))
* raise the contrast of the failed-submit alert ([30dba54](https://github.com/lenneTech/bug.lt/commit/30dba54a791ca5448f5ef596d465cb91b40ab892))
* show a German message when submitting the report fails ([c68c3e8](https://github.com/lenneTech/bug.lt/commit/c68c3e86ed0a38761c28bd5ba77b65a518c29ecf))
* show the submit toasts and the submit error in German ([eca254a](https://github.com/lenneTech/bug.lt/commit/eca254a44964a148ef1057711ddb2109c2fe1647))
* **types:** resolve vue-tsc errors in the runtime code ([78d5b01](https://github.com/lenneTech/bug.lt/commit/78d5b01a6c8d1b4851d4762e77265669e8800cc1))

### 📚 Documentation

* **adr:** accept ADR-019 ([44a231a](https://github.com/lenneTech/bug.lt/commit/44a231a327b54c8e912f35667aebee1627579c0b))
* **adr:** correct line citations moved by later commits ([a7c7214](https://github.com/lenneTech/bug.lt/commit/a7c7214cc49b758d80cfbf90e211d145f48c9b0b))
* **adr:** reconstruct architecture decisions ([71a1386](https://github.com/lenneTech/bug.lt/commit/71a13864f636028d60212ebc3e90570311c41bd0))
* **adr:** runtime dependencies are caret ranges above known advisories ([7f67a81](https://github.com/lenneTech/bug.lt/commit/7f67a815143eccf77d5fbfb8fb639c0ba0df4447))
* describe only the semantic-release path, update ADR-006/008 notes ([e9e9672](https://github.com/lenneTech/bug.lt/commit/e9e96725229f5db4949ace725fd20581e0c803a6))
* follow the new docs convention ([#8](https://github.com/lenneTech/bug.lt/issues/8)) ([93f156d](https://github.com/lenneTech/bug.lt/commit/93f156d3f1a010c70911e4c9488def1431d0c333))
* **README:** require Nuxt 4.1 for the default ui: true mode ([5550559](https://github.com/lenneTech/bug.lt/commit/5550559b143bb0fe7c38fc5f4825fbbb424e2473))
* ui:false does not register @nuxt/ui, but still installs the package ([4bdea7a](https://github.com/lenneTech/bug.lt/commit/4bdea7a83157c081527ddd6741d9de9c355bdd67))

### ✅ Tests

* cover the failed-submit path of both composables and modals ([d17c613](https://github.com/lenneTech/bug.lt/commit/d17c613d9e03feeb895773edee447def274c426e)), closes [#ui](https://github.com/lenneTech/bug.lt/issues/ui)
* resolve vue-tsc errors in the test suite ([79b24fd](https://github.com/lenneTech/bug.lt/commit/79b24fdf7b26a119acc090a29423b20ec8a142a7))

### 🏗️ Build System

* **deps:** re-resolve package-lock.json for a consistent tree ([1e5024d](https://github.com/lenneTech/bug.lt/commit/1e5024d5daea79573608af7f5f9752831246710c))

## [1.6.10](https://github.com/lenneTech/bug.lt/compare/v1.6.9...v1.6.10) (2026-11-09)

### 🐛 Bug Fixes

* **release:** publish with npm provenance via Trusted Publishing (OIDC) ([160f4d0](https://github.com/lenneTech/bug.lt/commit/160f4d04fd8023fcbfca3e49b425a55c96c3d554))

### 📚 Documentation

* Laufzeit-Env-Variablen für deployte Stages dokumentieren ([a779a27](https://github.com/lenneTech/bug.lt/commit/a779a2728e7963d8927af538afcc977cef2321a3))

### 👷 CI/CD

* publish via npm Trusted Publishing (OIDC) instead of NPM_TOKEN ([#7](https://github.com/lenneTech/bug.lt/issues/7)) [skip ci] ([f166c7e](https://github.com/lenneTech/bug.lt/commit/f166c7eafe9850e4534cdbbbfd6e72fdcf09c2e8))

## [1.6.9](https://github.com/lenneTech/bug.lt/compare/v1.6.8...v1.6.9) (2026-06-26)

### 🐛 Bug Fixes

* address PR review comments (SSR-safe monitoring, FileReader errors) ([d03de4e](https://github.com/lenneTech/bug.lt/commit/d03de4eb7c210181e70e199c90bf3e6f72c2ce90))
* address second PR review round (a11y, asset typing, deprecations) ([6322bed](https://github.com/lenneTech/bug.lt/commit/6322bed2df012ac60d7934dcd57b4e675023d3c1))
* self-contained ui:false mode without @nuxt/ui ([#5](https://github.com/lenneTech/bug.lt/issues/5)) ([b9f4a11](https://github.com/lenneTech/bug.lt/commit/b9f4a11cd1c6807e5897f7e1c9158350ca778447))

## [1.6.8](https://github.com/lenneTech/bug.lt/compare/v1.6.7...v1.6.8) (2026-06-17)

### 🐛 Bug Fixes

* handle URL/Request objects in fetch interceptor + null-safe Linear formatting ([#3](https://github.com/lenneTech/bug.lt/issues/3)) ([3f76ad1](https://github.com/lenneTech/bug.lt/commit/3f76ad1ade43218936b5be2f46c8b15b034540c1))

## [1.6.7](https://github.com/lenneTech/bug.lt/compare/v1.6.6...v1.6.7) (2026-06-01)

### 🐛 Bug Fixes

* bug-report endpoint /api collision (DEV-2114) + BugReportButton hydration (DEV-2017) ([#2](https://github.com/lenneTech/bug.lt/issues/2)) ([14b8d6b](https://github.com/lenneTech/bug.lt/commit/14b8d6b297aa024b6c080970730ca20137938616))

## [1.6.6](https://github.com/lenneTech/bug.lt/compare/v1.6.5...v1.6.6) (2026-03-06)

### ♻️ Code Refactoring

* migrate env vars to NUXT_ prefix convention ([b4f9356](https://github.com/lenneTech/bug.lt/commit/b4f9356b9d45f592e9ea49db32b7f695df4e08da))

## [1.6.5](https://github.com/lenneTech/bug.lt/compare/v1.6.4...v1.6.5) (2025-12-17)

### 🐛 Bug Fixes

* update button base classes in BugReportButton and adjust footer layout in BugReportModal ([4b8f6a5](https://github.com/lenneTech/bug.lt/commit/4b8f6a5512aafbb0940f48b3e95068c514d7f4f2))

## [1.6.4](https://github.com/lenneTech/bug.lt/compare/v1.6.3...v1.6.4) (2025-12-17)

### 🐛 Bug Fixes

* adjust button styles in BugReportModal and update base classes in BugReportButton ([1859cbf](https://github.com/lenneTech/bug.lt/commit/1859cbfc1594b27f2d31e85ada33aaea9e333c97))

## [1.6.3](https://github.com/lenneTech/bug.lt/compare/v1.6.2...v1.6.3) (2025-12-17)

### 🐛 Bug Fixes

* update button styles and improve form submission handling in BugReport components ([73ce944](https://github.com/lenneTech/bug.lt/commit/73ce944cff2574801ae430409804f521db430cca))

## [1.6.2](https://github.com/lenneTech/bug.lt/compare/v1.6.1...v1.6.2) (2025-12-17)

### 🐛 Bug Fixes

* handle undefined, functions, and symbols in cleanConsoleMessage ([f2efc88](https://github.com/lenneTech/bug.lt/commit/f2efc88d7aee3a45b84a2f19edb76cfd615715ff))

## [1.6.1](https://github.com/lenneTech/bug.lt/compare/v1.6.0...v1.6.1) (2025-11-27)

### 🐛 Bug Fixes

* fix linear ticket format ([eb16055](https://github.com/lenneTech/bug.lt/commit/eb1605572b2bddd1136571b1dd65f669423d69c2))

## [1.6.0](https://github.com/lenneTech/bug.lt/compare/v1.5.0...v1.6.0) (2025-11-27)

### 🚀 Features

* update docs to reflect client-side screenshot implementation and new tracking features ([491e894](https://github.com/lenneTech/bug.lt/commit/491e894919bcbdd8f97b6b5da511e0c35d3418e2))

## [1.5.0](https://github.com/lenneTech/bug.lt/compare/v1.4.0...v1.5.0) (2025-11-27)

### 🚀 Features

* optimize Linear issue formatting and disable noisy user journey events ([a42cc9b](https://github.com/lenneTech/bug.lt/commit/a42cc9b45fe7509103742aff640d4ca51c68cd4c))

## [1.4.0](https://github.com/lenneTech/bug.lt/compare/v1.3.0...v1.4.0) (2025-11-27)

### 🚀 Features

* Replace Puppeteer with modern-screenshot for client-side captures ([13d553a](https://github.com/lenneTech/bug.lt/commit/13d553a530b8ea9f75782231ad0d55ab014ff242))

## [1.3.0](https://github.com/lenneTech/bug.lt/compare/v1.2.0...v1.3.0) (2025-11-24)

### 🚀 Features

* erweitere Benutzerreise-Tracking und Fehlerberichterstattung mit neuen Optionen ([3419486](https://github.com/lenneTech/bug.lt/commit/341948648ec80ff30cc34277b32bbced5ae002f4))
* Implement user journey tracking and bug reporting enhancements ([76c6dbf](https://github.com/lenneTech/bug.lt/commit/76c6dbf29bd50c5bd375540de96952b7aeedd01d))

## [1.2.0](https://github.com/lenneTech/bug.lt/compare/v1.1.6...v1.2.0) (2025-10-13)

### 🚀 Features

* add HTTP Basic Authentication support for screenshot functionality ([96c5bae](https://github.com/lenneTech/bug.lt/commit/96c5bae9b6d4e27836fcb6291b2b2f91aad79569))

## [1.1.6](https://github.com/lenneTech/bug.lt/compare/v1.1.5...v1.1.6) (2025-10-08)

### ♻️ Code Refactoring

* update dependencies for Nuxt and related packages ([abf8c41](https://github.com/lenneTech/bug.lt/commit/abf8c4165daa5b6b834e63fae2eb0dd79bf68e09))
* update dependencies for Nuxt and related packages ([6a71873](https://github.com/lenneTech/bug.lt/commit/6a718734549ad1d1edb7be36cbfdf89219caa308))

## [1.1.5](https://github.com/lenneTech/bug.lt/compare/v1.1.4...v1.1.5) (2025-09-05)

### ♻️ Code Refactoring

* enhance bug report submission with toast notifications for success and error feedback ([9c31eba](https://github.com/lenneTech/bug.lt/commit/9c31eba26bf966ba7dfd799bc3987d4270dead42))

## [1.1.4](https://github.com/lenneTech/bug.lt/compare/v1.1.3...v1.1.4) (2025-09-05)

### ♻️ Code Refactoring

* simplify useRuntimeConfig mock implementation in tests ([3badb1d](https://github.com/lenneTech/bug.lt/commit/3badb1d53ee635a3fe7b8d8cf111f3b292122705))
* update useRuntimeConfig usage in bug report handler and tests ([51e4352](https://github.com/lenneTech/bug.lt/commit/51e4352fab4302be4f7013898e89468b5895908a))
* utilize useRuntimeConfig in bug report event handler ([3d875c0](https://github.com/lenneTech/bug.lt/commit/3d875c079c1258245e22c94f9910f5b9f2c7f977))

## [1.1.3](https://github.com/lenneTech/bug.lt/compare/v1.1.2...v1.1.3) (2025-09-05)

### ♻️ Code Refactoring

* integrate useRuntimeConfig in BugReportButton and BugReportForm components ([47c1a03](https://github.com/lenneTech/bug.lt/commit/47c1a037452373d61001e0e5a69e691599287c7d))

## [1.1.2](https://github.com/lenneTech/bug.lt/compare/v1.1.1...v1.1.2) (2025-09-05)

### ♻️ Code Refactoring

* streamline runtime configuration and plugin registration in module ([13880c4](https://github.com/lenneTech/bug.lt/commit/13880c455dcd810560f07f6a8072315de685f408))

## [1.1.1](https://github.com/lenneTech/bug.lt/compare/v1.1.0...v1.1.1) (2025-09-05)

### ♻️ Code Refactoring

* rename plugin.client.ts to bug-lt.ts and update plugin registration ([5d400b2](https://github.com/lenneTech/bug.lt/commit/5d400b23b4e99756444d61621b38de5fda1e0497))

## [1.1.0](https://github.com/lenneTech/bug.lt/compare/v1.0.2...v1.1.0) (2025-09-05)

### 🚀 Features

* add support for optional @nuxt/ui module and remove customCSS option ([7ae78df](https://github.com/lenneTech/bug.lt/commit/7ae78df32f375a51b3edd1ab5ba8854f09262d75))

### ✅ Tests

* update module tests to use async setup and add installModule mock ([167963d](https://github.com/lenneTech/bug.lt/commit/167963d0e09eb1d1f9f6bb006237c15a0e0a20ab))

## [1.0.2](https://github.com/lenneTech/bug.lt/compare/v1.0.1...v1.0.2) (2025-09-05)

### ♻️ Code Refactoring

* reorder build step in release workflow for clarity ([b0c6d7a](https://github.com/lenneTech/bug.lt/commit/b0c6d7a9c7e62bca80325666f95341501b7b5351))
* simplify release workflow by removing manual version input and unnecessary steps ([0f58eb3](https://github.com/lenneTech/bug.lt/commit/0f58eb39cd257d6ec4ce4dfcb8a01ea685afa76b))

## [1.0.1](https://github.com/lenneTech/bug.lt/compare/v1.0.0...v1.0.1) (2025-09-05)

### 🐛 Bug Fixes

* remove unnecessary dist directory from release assets ([c715a39](https://github.com/lenneTech/bug.lt/commit/c715a3924ff67d820a216507b021b252f0171f36))

## 1.0.0 (2025-09-05)

### 🐛 Bug Fixes

* update homepage and repository URLs in package.json ([93a4ca0](https://github.com/lenneTech/bug.lt/commit/93a4ca07cfff7f7f4fc4e86c84053097c35e5c33))
* update repository URL in .releaserc.json ([f2a686a](https://github.com/lenneTech/bug.lt/commit/f2a686accc49d77699eacbc4429c7db201d70c97))

### ♻️ Code Refactoring

* make bug report interface properties optional and remove nuxt-icon dependency ([07baf91](https://github.com/lenneTech/bug.lt/commit/07baf91fbcfc0b07310d78f3667c2bfa9230f528))

## [1.0.0] - Initial Release

### Features

- ✨ Complete Nuxt 4 module for bug reporting with Linear integration
- 📸 Screenshot capture using server-side Puppeteer
- 🌐 Browser information collection (user agent, viewport, performance metrics)
- 📝 Console log capturing and history
- 🎯 Configurable bug report button with customizable position
- 🔗 Automatic Linear issue creation with team/project resolution
- 🏷️ Dynamic label creation based on bug report type
- 🇩🇪 German language interface for German customers
- 📎 Screenshot attachment upload to Linear issues
- 🎨 Nuxt UI integration for all UI components
- ⚙️ Comprehensive configuration options
- ✅ Complete test suite with 51 passing tests
- 📚 Detailed documentation and setup instructions
- 🚀 GitHub Actions for automated publishing
