# Op.stap – compacte weergave & export

Een Chrome-extensie die de doelenkiezer op
[opstap.katholiekonderwijs.vlaanderen](https://opstap.katholiekonderwijs.vlaanderen)
overzichtelijker en afdrukbaar maakt.

---

## 🇳🇱 Voor gebruikers

### Wat doet deze extensie?

Op.stap toont leerdoelen in een brede lijst. Deze extensie maakt daar een
compacter, praktischer werkblad van:

- **Compacte werkbalk** – de knoppen bovenaan worden kleiner en verhuizen naast
  het logo; de zoekbalk krijgt een eigen rij. Zo blijft er meer ruimte over voor
  de doelen zelf.
- **Toelichting bij elk doel** – zet in *Weergaveopties* de optie
  *"Toon korte toelichting bij elk doel"* aan om onder elk doel meteen de uitleg
  en voorbeelden te zien, zonder te moeten doorklikken.
- **Groepen in- en uitklappen** – ook de tussenkopjes die Op.stap zelf niet kan
  inklappen, krijgen een pijltje om open of dicht te vouwen.
- **Volledige breedte** – overbodige marges en kaders verdwijnen, zodat je meer
  op je scherm ziet.

### Doelen afdrukken of als PDF bewaren

Klik op de **printerknop** in de werkbalk (naast het logo). De extensie:

1. loopt automatisch door de volledige lijst (je ziet een voortgangsbalk
   *"Doelen verzamelen…"*);
2. opent een nieuw tabblad met een net, compact **A4-werkblad**.

In dat tabblad kun je:

- een **eigen titel** invullen (bv. *3A – Herfst*), die bovenaan het blad komt;
- **Toelichting**, **Voorbeelden** en **Woordenschat** apart tonen of verbergen;
- de **uitleg over de volle breedte** zetten, zodat er meer op een blad past;
- **Aankruisvakjes**, **leerjaar**, **MD-link** en een **Checklist-modus** (dicht, zonder uitleg)
  aan- of uitzetten;
- **Elk domein op een nieuwe pagina** laten beginnen, en **tekstgrootte**, **1 of 2 kolommen**
  en **oriëntatie** kiezen;
- op **Print / PDF** klikken (of `Ctrl/Cmd + P`) om af te drukken of als PDF te
  bewaren. Datum en paginanummers staan automatisch onderaan.

Je keuzes worden onthouden voor de volgende keer. *Standaardinstellingen* zet alles terug.

> **Enkel geselecteerde doelen afdrukken?** Vink in Op.stap de gewenste doelen
> aan (de vakjes in de lijst). Zijn er doelen aangevinkt, dan bevat het werkblad
> **alleen die doelen**. Is er niets aangevinkt, dan wordt het volledige domein
> afgedrukt.

Over *"Routedoelen en groepen (4)"*: dat getal komt van Op.stap zelf en toont
hoeveel routedoelen/groepen je op dat moment als filter geselecteerd hebt.

### Installeren (Chrome, Brave of Edge)

De extensie zit niet in de webshops; je laadt ze zelf in ("uitgepakt laden"). Dat is in de
drie browsers bijna identiek.

1. **Download de bestanden.** Klik op deze pagina op de groene knop **`Code` → `Download ZIP`**
   en pak het ZIP-bestand uit naar een map die je makkelijk terugvindt
   (bv. `Documenten/opstap-extended`). *Of*, als je Git kent:
   ```
   git clone https://github.com/RareGoudvis/ce-opstap-curriculum-utility.git
   ```
   > Belangrijk: onthoud waar de map staat en verwijder ze niet — de browser leest de
   > extensie telkens uit die map.

2. **Open de extensiepagina** in je browser:
   - **Chrome:** typ `chrome://extensions` in de adresbalk en druk Enter.
   - **Brave:** typ `brave://extensions`.
   - **Edge:** typ `edge://extensions`.

3. **Zet "Ontwikkelaarsmodus" aan** (schuifknop rechtsboven; in Edge links onderaan).

4. Klik op **"Uitgepakt laden"** (Edge: "Load unpacked") en kies de **map** die je in stap 1
   hebt uitgepakt — de map waarin `manifest.json` staat.
   > Kies de map zelf, niet het ZIP-bestand en niet een submap. Zit je één niveau te diep,
   > dan meldt de browser dat er geen `manifest.json` gevonden is.

5. Klaar — "Op.stap – compacte weergave & export" verschijnt in de lijst met een goudvis-icoon.
   Open [opstap.katholiekonderwijs.vlaanderen](https://opstap.katholiekonderwijs.vlaanderen)
   en de verbeteringen verschijnen automatisch.

> **Bijwerken naar een nieuwere versie:** download opnieuw de ZIP en vervang de bestanden in
> dezelfde map (of `git pull`). Klik daarna op de extensiepagina op het **↻ (vernieuwen)**-icoon
> bij de extensie, of herstart de browser.

> **Werkt er iets niet?** Controleer of je op de juiste site zit, ververs de pagina (F5), en
> kijk of de extensie op de extensiepagina **ingeschakeld** staat. Verdwijnt de extensie na een
> herstart, dan is de map verplaatst of verwijderd — laad ze opnieuw via stap 4.

---

## 🇬🇧 For developers

### Overview

A Manifest V3 extension with a single content script that runs in the page's
**MAIN world** on `https://opstap.katholiekonderwijs.vlaanderen/*`. MAIN world is
required because the script reads React fiber props off DOM nodes (see below),
which an isolated content-script world cannot access.

```
manifest.json      MV3 manifest (content_scripts, world: MAIN, icons)
content.js         all logic (single IIFE)
icons/             toolbar icons (goldfish w/ glasses + tophat)
make_icons.py      Pillow script that renders the icons
```

### How it works

The app renders inside an `<op-stap-selector>` web component using **nested open
Shadow DOM**. The script boots by polling for
`host.shadowRoot.querySelector('.op-stap-selector__toolbar')`, then wires a
`MutationObserver` on the shadow root to re-apply everything as the SPA re-renders.

**UI enhancements** (`relocate`, `addOption`, `enhanceCollapse`, `injectStyle`):

- `relocate()` moves the whole toolbar node (React-safe, one-unit move) into the
  logo row, relabels the two dropdown buttons as icon/text buttons, and adds a
  third **export** icon button.
- `addOption()` injects the "Toon korte toelichting" checkbox into *Weergaveopties*.
- `inject()` reads a goal's data via `getItem()` — walking `__reactFiber$…` up to
  the fiber whose `memoizedProps.item` has an `identifier` + `description` — and
  renders the description inline. `align()` measures the goal's own columns so the
  label lines up under the number.
- `enhanceCollapse()`/`applyCollapse()` add collapse toggles to headers that Op.stap
  doesn't collapse natively, operating on the flat sibling-row container and hiding
  rows until the next header at the same-or-higher `category__list-item--levelN`.

**Print/export** (`runExport` and helpers):

The goal list is **react-virtuoso virtualized** — only the ~visible rows exist in
the DOM — and lives in nested shadow roots. So export works like this:

1. `collectAll(node)` recurses every nested `.shadowRoot` to gather all elements.
2. `harvestRows(root, onProgress)` finds the scroll container (`findScroller`),
   then auto-scrolls it top→bottom. After each step it re-scans and classifies every
   row wrapper (`[data-index]`) via `classifyRow()` into `header` / `year` / `goal`,
   storing them in a `Map` keyed by `data-index` (dedupe across overlapping steps).
   A progress modal (`showProgress`/`updateProgress`) reflects `scrollTop/scrollHeight`.
   Selection is read from the row's native `<input class="checkbox">.checked`; the
   goal code from `/\d\.\d\.GL[\d.]+/`; the description from the React `item`.
3. `buildTree()` folds the ordered rows into `domain → subdomain → group → goal`
   (three shallowest header levels map to the three tiers). If any goal is checked,
   `filterChecked()` keeps only checked goals and prunes empty branches.
4. `renderDoc()` returns a self-contained HTML document — an op.stap-styled shell
   (left sidebar nav + right A4 sheet), screen-only toggles, a magenta Print button,
   and a date + page-number footer in `@page` margin boxes.
   `worksheetUI()` is serialised into that document; it applies the settings and keeps
   them in `localStorage`. It's opened
   with `window.open()` (allowed: triggered by the user's click).

### Palette

Official Op.stap colors are hardcoded in `PALETTE` (from live DevTools recon):
teal `#5AC3CC`, magenta `#B72A8D`, ink `#34495E`, tints `#E9F7F8` / `#F0F2F5`.

### Gotchas

- Keep everything in MAIN world — `getItem()` depends on page-context React fibers.
- Always recurse **all** nested shadow roots; a single-level query misses rows.
- The list is virtualized: never assume the DOM holds every goal — scroll-harvest.
- `window.open` must stay inside the user-gesture click handler or it's blocked.
