# welchertagistheute.net

Next.js-Website: Datum, Feiertage, Aktionstage, Datumsrechner und Tageszähler für Deutschland.

- `npm install`, `npm run dev`, `npm test`, `npm run build`
- `lib/datum.ts`, `lib/feiertage.ts`: Berechnungen (mit Tests in `tests/`)
- `lib/aktionstage.ts`: Aktionstage mit Quelle, ein Eintrag pro Zeile
- `lib/site.ts`: Betreiberangaben für Impressum und Datenschutz. Solange sie leer sind, gibt es kein Impressum und keine Links darauf, und Datenschutz steht auf `noindex`. Nach dem Ausfüllen erscheint alles von selbst.
- `GTM_ID` in `lib/site.ts`: Google Tag Manager, lädt nur nach Zustimmung im Banner. Google Analytics (G-LT4TJJJ090) steckt im Container, daher kein eigenes gtag.js.

## Neue Seite veröffentlichen

1. Seite in `seiten/` anlegen (Typ `Seite` aus `lib/typen.ts`) und in `lib/seiten.ts` in `ALLE` eintragen.
2. `live` auf das Veröffentlichungsdatum setzen. Vorher liefert die Adresse 404. Ab diesem Tag (Zeitzone Berlin) erscheint sie von selbst, auch in Silo-Links und Sitemap.
3. In Fließtexten nur auf Seiten verlinken, die schon live sind.

Das Datum wird bei jedem Aufruf auf dem Server für `Europe/Berlin` berechnet. Seiten mit „heute“ dürfen nicht statisch oder gecacht sein.
