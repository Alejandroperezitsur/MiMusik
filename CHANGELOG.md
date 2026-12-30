# Changelog

All public MiMusik releases are documented here.

This project follows Keep a Changelog and Semantic Versioning.

## [Unreleased]

- Playwright E2E coverage for import, queue and backup/restore is planned for the next phase.

## [1.0.0] - 2026-12-30

### Added
- Offline-first local music library with IndexedDB/Dexie, queue, playlists and listening stats.
- SHA-256 `.mimusik` backup and restore with merge/replace confirmation.
- 20 unit tests across 9 Vitest files.
- Playwright + axe WCAG 2.1 A/AA verification on desktop and mobile.

### Changed
- Removed 36 unused dependencies and 48 unreferenced UI components.
- Removed mobile viewport zoom blocking and raised track-header contrast.

### Release
- PWA build and GitHub Pages deployment.
- Release archive and SHA-256 checksums attached per tag.
