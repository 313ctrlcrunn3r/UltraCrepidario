# UltraCrepidario

Hub statico di mockup front-end alternativi per due progetti editoriali italiani — **Soglia** (rivista di politica, prosa e poesia) e **La Zona Rivista** — pubblicato via GitHub Pages. Ogni sottocartella è una versione indipendente e autonoma, prodotta con uno strumento diverso.

## Versioni

| Cartella | Progetto | Note |
|---|---|---|
| `agente/` | La Zona Rivista | Prototipo statico autonomo, senza JavaScript |
| `chatgpt/` | Soglia | Pagine a file singolo, CSS inline |
| `claude/` | Soglia | Bootstrap 5.3.3 + Newsreader, CSS/JS estratti |
| `mistral/` | Soglia | Design system completo: README, `docs/`, token di design |
| `soglia/` | Soglia | Variante Bootstrap + Newsreader |
| `zai/` | Soglia | Variante Bootstrap + Newsreader con immagini proprie |

## Strumenti

| Cartella | Note |
|---|---|
| `colori/` | 24 carte Pantone beige e avorio, dalla più chiara alla più scura, più la galleria di confronto |
| `riferimento_colori/` | Pagine di riferimento colore precedenti |

Le copie archiviate delle iterazioni precedenti stanno in `zona_old_test1/` (copia di `mistral/`) e `zona_old_test2/` (copia di `zai/`); sono escluse dal launcher.

## Come funziona

La `index.html` alla radice elenca ogni sottocartella come "versione del sito" e vi collega, con una sezione separata per gli strumenti. Owner e repo vengono rilevati automaticamente da `location.hostname`/`pathname` sui domini `*.github.io`, con valori fissi nello script come fallback esplicito (es. dominio personalizzato); GitHub Pages pubblica l'intero repository via `.github/workflows/static.yml`.

## Licenza

PolyForm Strict License 1.0.0 — l'uso è permesso, ma la ridistribuzione e le opere derivate no. Vedi `LICENSE`.
