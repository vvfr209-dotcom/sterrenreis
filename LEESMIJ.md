# Sterrenreis van Achille — gewone website (GitHub Pages)

## 1. Online zetten (5 minuten)
1. Ga naar github.com/new, naam: `sterrenreis`, kies **Public**, klik **Create repository**.
2. Klik **uploading an existing file** en sleep alle bestanden uit deze map erin (index.html, de 5 mp4's, poster.jpg, extra.json). Klik **Commit changes**.
3. Ga naar **Settings > Pages**, bij "Branch" kies `main` en `/ (root)`, klik **Save**.
4. Na 1 à 2 minuten staat de site op: `https://vvfr209-dotcom.github.io/sterrenreis/`. Die link kun je delen; er is geen login nodig.

## 2. Resultaten naar jou laten sturen (optioneel, 5 minuten)
1. Maak een nieuwe Google Sheet, bv. "Resultaten Achille".
2. Extensies > Apps Script, plak de inhoud van `google-apps-script.js`, sla op.
3. Implementeren > Nieuwe implementatie > type **Web-app**, uitvoeren als **ik**, toegang **iedereen**. Geef toestemming.
4. Kopieer de web-app-URL en plak ze in `index.html` bij `const RESULT_URL='';` (tussen de aanhalingstekens). Upload index.html opnieuw.
Elke afgewerkte oefenreeks komt dan als nieuwe rij in de Sheet.

## Extra oefeningen
`extra.json` bevat extra oefeningen op maat. Leeg (`[]`) = geen extra planeet.
