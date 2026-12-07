# Korty – egyetemi termékkoncepció

Magyar nyelvű, ötoldalas React + TypeScript webhely (Vite). Útvonalak: `/`, `/okoskulacs`, `/adatok`, `/piackutatas`, `/gyik`, hibás útvonalhoz 404.

## Futtatás

```
npm install
npm run dev        # fejlesztői szerver: http://localhost:5173
npm test           # a napló számításának egységtesztjei
npm run build      # típusellenőrzés + éles build a dist/ mappába
```

Statikus tárhelyen az ismeretlen útvonalakat az `index.html`-re kell irányítani (SPA fallback), különben a mélylinkek 404-et adnak.

## Szerkezet

- `src/components/` – SiteLayout, Header, Footer, Button, Card, Accordion, IntakeDemo, ProgressIndicator, ResearchView, SourceLink, StatusMessage
- `src/data/content.ts` – ismétlődő tartalom, források, versenytársak (ellenőrzés dátumával)
- `src/data/nhanes.ts` – kutatási adat helye; jelenleg `null`, ezért üres állapot látszik
- `src/lib/intake.ts` – bevitel-ellenőrzés, összeg, haladás (tesztelt)
- `src/state/IntakeContext.tsx` – a napló állapota (csak memóriában, a főoldal és a kulacsoldal ugyanazt használja)
- `src/styles.css` – közös stílusváltozók és reszponzív szabályok

## Ismert hiányok

- A CDC/NHANES adatot (DR1TOT_L, DR1_320Z, súlyokkal és demográfiával) nem olvastuk be; a `researchDataset` kitöltéséig nincs grafikon.
- Az EFSA-számértékek nem szerepelnek, mert a teljes szöveget nem tudtuk ellenőrizni.
- A termékárakat és funkciókat közzététel előtt újra kell ellenőrizni a gyártói oldalakon.
- Canva: ez önálló frontend; a Canva Websites/Code oldalon a tartalom és a komponensek kézzel építhetők újra, a Canva-korlátokat a súgóban kell ellenőrizni.
- A Manrope betűtípust a Google Fonts tölti be (külső szolgáltató).
