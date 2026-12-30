# QA report — MiMusik Web (fase de ingeniería)

Date: 2026-12-29 · Method: Playwright (Chromium) + axe-core with WCAG 2.1 A/AA rules against the production build served by `vite preview`, at 1440×900 and 390×844, on the empty-library state.

## Result

| Check | Desktop 1440 | Mobile 390 |
| --- | --- | --- |
| axe-core (wcag2a/aa, 21a/aa) | 0 violations | 0 violations |
| Console / `pageerror` errors | 0 | 0 |
| Failed requests | 0 | 0 |
| Broken images | 0 | 0 |

Observed flows: PWA shell load, empty library, navigation surfaces, persistent player frame and the 31 interactive controls of the home workspace.

## Fixes applied in this phase

1. **Track header contrast:** `.track-columns` labels moved from `#748079` (4.31:1 on `#151918`) to `#8e9a93` (6.08:1) in dark mode, with a light-mode override (`#4f5c55`, 5.99:1 on `#efede6`).
2. **Viewport zoom:** removed `maximum-scale=1` from `client/index.html` so mobile browsers can zoom.
3. **Dependency pruning:** removed 36 unused dependencies (unused Radix packages, axios, nanoid, streamdown, zod, etc.) and 48 unreferenced `client/src/components/ui` files, keeping only the five in use.

## Limits

- The audit runs against the local production build; no CI job runs Playwright/axe on every push yet (a candidate for the next phase).
- Import, queue, playlist and backup flows are covered by 20 unit tests (9 files) with `fake-indexeddb`, not by automated E2E yet; the previous phase verification docs (`docs/phase3-verification.md`) record the manual visual checks.
