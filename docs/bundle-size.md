# Presupuesto de bundle — MiMusik

Límite del chunk principal (`index`): **400 KB** (minificado, sin compresión).

## Medición actual

| Chunk | Tamaño | Gzip | Contenido |
|-------|--------|------|-----------|
| `index` | 287.7 KB | — | Shell de la aplicación |
| `charts` | 388.3 KB | — | Recharts (gráficos, diferido) |
| `Home` | 339 KB | — | Espacio de trabajo principal (diferido) |
| `metadata-parser` | 332.5 KB | — | music-metadata-browser (diferido) |
| `sortable-workspace` | 44.3 KB | — | @dnd-kit (diferido) |
| `LibraryCarePanel` | 41.9 KB | — | Biblioteca (diferido) |

## Cómo se mide

`pnpm build` genera los chunks en `dist/public/assets/`. El tamaño del chunk principal (`index-*.js`) se mide sin compresión y no debe exceder los 400 KB.

## Decisiones de partición

- `charts`: Recharts (gráficos, cargado bajo demanda).
- `metadata-parser`: music-metadata-browser + file-type (análisis de metadatos de audio, diferido).
- `sortable-workspace`: @dnd-kit (arrastrar y soltar en listas de reproducción, diferido).
- El chunk principal contiene el shell de la aplicación y el reproductor de audio.
