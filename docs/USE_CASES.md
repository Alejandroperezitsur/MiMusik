# MiMusik Web use cases

## UC-1 — Import local audio

1. The user opens the app and chooses **Import**.
2. Files (MP3, WAV, OGG, FLAC, M4A, AAC) are filtered, fingerprinted for duplicates and parsed for embedded metadata and cover art.
3. Each track is stored in IndexedDB as an audio `Blob` with metadata, optional artwork and a best-effort 256-sample waveform cache.
4. Unsupported or duplicate files are reported per file without stack traces; a failed waveform decode never drops the track.

## UC-2 — Listen offline

1. After the first visit, the service worker caches the app shell.
2. Without connectivity the app starts and plays imported audio from IndexedDB.
3. Playback uses one audio engine; switching tracks revokes the previous object URL.

## UC-3 — Organize the library

1. Search, group and filter tracks (library health and collection views handle large libraries via virtualization).
2. Build playlists, mark favorites, review recents and play counts.
3. Reorder the queue, play next, and use keyboard shortcuts and the seekable waveform rail.

## UC-4 — Export and restore a backup

1. **Export:** creates a `.mimusik` archive with `manifest.json`, `library.json`, media entries and SHA-256 hashes per entry.
2. **Preview:** restore shows record counts, archive size, existing-library conflicts and warnings before writing.
3. **Merge:** adds non-conflicting records inside a Dexie transaction.
4. **Replace:** requires explicit acknowledgement, clears data tables and restores the validated archive.
5. **Corrupt archive:** rejected during validation (extension, size, structure, schema, references or hashes); the local library is untouched.

## UC-5 — Care for the library

1. **Library Care** reports storage usage, missing audio, invalid metadata, duplicate candidates and orphaned references.
2. Repairs are explicit actions with confirmation; nothing is auto-deleted.
3. Waveform cache and playback history can be cleared to reclaim space.

## UC-6 — Keep statistics local

1. Playback events are stored in `playbackEvents`.
2. Statistics (listening log, totals, favorites) are derived locally from those events.
3. No listening data leaves the device.

## Limits

- No streaming, catalog or account: only the user's own audio is playable.
- Browser quota and eviction apply; the user must export backups to move or protect a library.
- The user is responsible for the rights to the audio they import.
