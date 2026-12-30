# ADR 0001 — Local-first media storage, verifiable backups and lazy code

- **Status:** accepted
- **Context:** MiMusik plays music the listener already owns. It must work without an account, a server or a catalog API, keep imported audio on the device, and let the user move a library between browsers with backups that can be proven intact.
- **Decision:**
  - Imported audio, cover art and waveform data live in IndexedDB (`Dexie`) as `Blob` values, not in the service-worker cache, so the shell cache and the user's media are never duplicated. Playback creates a short-lived object URL from the stored Blob and revokes it when the source changes.
  - The single audio engine (`audio-engine.ts`) owns the live `HTMLAudioElement`; `useAudioPlayer` coordinates its events with the persisted library and local statistics.
  - Backups are `.mimusik` ZIP-compatible containers with `manifest.json` (format, schema version, creation time, app version, record counts) and per-entry SHA-256 integrity hashes. Restore validates extension, size limit, structure, schema, references and hashes before opening a Dexie transaction; merge adds non-conflicting records, replace requires explicit acknowledgement and clears tables only after validation succeeds.
  - Heavy trees (charting, metadata parser, sortable workspace, playlists, Library Care) are code-split with React.lazy and manual chunks; the PWA shell is precached by Workbox with a configurable GitHub Pages base path.
  - Dexie schema is versioned (v3 adds the waveform version index while retaining earlier tables); Library Health never auto-deletes songs and reports missing audio, invalid metadata, duplicate candidates and orphaned references before any explicit repair.
- **Consequences:**
  - No backend, authentication or catalog API: media and statistics stay on the device and only leave it through an explicit backup export.
  - Browser quota and eviction are browser-controlled; a cleared site data removes the library unless the user exported a backup.
  - Codec/decode support varies by browser: a track can be imported while its waveform decode fails, and the app degrades to a fallback rather than dropping the media.
  - Bundle output is measured (`pnpm analyze`, `docs/bundle-analysis.html`); reported sizes are emitted assets, not network or rendering timings.
