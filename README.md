# hypnotherapie-nu-verbetering

Verbeterde conceptdemo van hypnotherapie.nu, naast de eerste versie in hypnotherapie-nu. Dezelfde exacte teksten als het origineel, met een editorial herontwerp en technische verbeteringen. Bewust los van de standaard werkwijze (geen AGENTS.md/BEM-verplichting): experimentele variant.

**Live (na Pages):** https://bbssolutions-hosting-freemiumapps.github.io/hypnotherapie-nu-verbetering/

## Ontwerp: minder AI, meer blad
- Warm papier-inkt palet (creme, inkt, mosgroen), serif-typografie vanaf het systeem (geen webfonts te laden).
- Genummerde secties (01-08), hairlines, drop cap in de bio, editorsfeer i.p.v. kaarten-grid.
- ondersteunt automatisch light + dark (prefers-color-scheme), print-stijl inbegrepen.
- Delen via het native deelmenu van het apparaat (js/share.js, Web Share API, valt terug op link/kopie); schakelaar donker/licht (js/theme.js, keuze bewaard in localStorage, zonder JS volgt de site het systeem); FAQ als native details/summary; beweging alleen met prefers-reduced-motion-respect.

## Snelheid
- Eén HTML + één CSS + twee miniscripts (delen, thema), geen webfonts, zes foto's, geen CDN: vrijwel directeer eerste weergave.

## SEO/GEO
- LocalBusiness + Person + FAQPage schema's; geo-coördinaten Schipborg (53.0718, 6.6683) in de structured data.
- Echte sitemap.xml + robots.txt met sitemapverwijzing.
- llm.txt met de feitelijke praktijkgegevens voor AI-assistenten (GEO).
- Semantische koppenstructuur en exacte originele teksten; contactgegevens ook als platte tekst.

## Open punten
- GitHub Pages aanzetten (Settings → Pages → main / root).
- og-image 1200x630, favicon.ico, apple-touch-icon (binair).
- [btw-id] in footer; privacyteksten juridisch controleren.
- Bij echte inzet: terugbrengen naar de basis-standaard voor CrocoBuilder-omzetting (deze variant valt buiten NOVAMIRA.md).
