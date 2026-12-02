# UltraCrepidario

Static hub of alternative front-end mockups for two Italian editorial projects — **Soglia** (rivista di politica, prosa e poesia) and **La Zona Rivista** — deployed via GitHub Pages. Each subfolder is an independent, self-contained version produced with a different tool.

## Versions

| Folder | Project | Notes |
|---|---|---|
| `agente/` | La Zona Rivista | Self-contained static prototype, no JavaScript |
| `chatgpt/` | Soglia | Single-file pages, inline CSS |
| `claude/` | Soglia | Bootstrap 5.3.3 + Newsreader, CSS/JS extracted |
| `mistral/` | Soglia | Full design system: README, `docs/`, design tokens |
| `soglia/` | Soglia | Bootstrap + Newsreader variant |
| `zai/` | Soglia | Bootstrap + Newsreader variant with own images |

## Tools

| Folder | Notes |
|---|---|
| `colori/` | 24 beige & ivory Pantone papers, light to dark, plus swatch gallery |
| `riferimento_colori/` | Earlier color reference pages |

Archived copies of older iterations live in `zona_old_test1/` (copy of `mistral/`) and `zona_old_test2/` (copy of `zai/`); they are excluded from the launcher.

## How it works

`index.html` at the root lists every subfolder as a "versione del sito" and links to it, with a separate section for the tools. Owner and repo are set in the script; GitHub Pages deploys the whole repository via `.github/workflows/static.yml`.

## License

PolyForm Strict License 1.0.0 — use is permitted, but redistribution and derivative works are not. See `LICENSE`.
