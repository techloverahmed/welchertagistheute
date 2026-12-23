import { L } from '../components/ui'
import { BETREIBER, GEPRUEFT, betreiberVollstaendig } from '../lib/site'
import { QUELLEN } from '../lib/aktionstage'
import type { Seite } from '../lib/typen'

const Betreiber = () => betreiberVollstaendig
  ? <address>{BETREIBER.name}<br />{BETREIBER.anschrift.map((z) => <span key={z}>{z}<br /></span>)}E-Mail: <a href={`mailto:${BETREIBER.email}`}>{BETREIBER.email}</a>{BETREIBER.telefon && <><br />Telefon: {BETREIBER.telefon}</>}</address>
  : <p className="hinweis">Die Angaben zum Betreiber werden gerade ergänzt.</p>

export const ueberUns: Seite = {
  pfad: '/ueber-uns/', kurz: 'Über uns', live: '2026-12-23',
  titel: () => 'Über uns: Wer hinter welchertagistheute.net steht',
  beschreibung: () => 'Was welchertagistheute.net macht, worauf wir achten und woher unsere Angaben kommen.',
  h1: () => 'Über uns',
  inhalt: () => <>
    <p className="einleitung">welchertagistheute.net beantwortet einfache Fragen zum Kalender: Welcher Tag ist heute, ist Feiertag, und was wird gefeiert?</p>
    <section><h2>Was du hier bekommst</h2><p>Die Antwort steht immer ganz oben. Darunter findest du die Einzelheiten, etwa die Lage in deinem Bundesland oder das Datum zum Kopieren. Alle Rechner funktionieren ohne Anmeldung.</p></section>
    <section><h2>Worauf wir achten</h2><ul><li>Das Datum wird bei jedem Aufruf für die Zeitzone Berlin berechnet.</li><li>Feiertage berechnen wir nach festen Regeln und gleichen sie mit veröffentlichten Übersichten ab.</li><li>Bei Aktionstagen nennen wir die Quelle. Ohne Quelle nehmen wir einen Tag nicht auf.</li></ul><p>Wie das im Detail geht, steht unter <L zu="/methodik/">Quellen und Methodik</L>.</p></section>
    <section><h2>Kontakt und Betreiber</h2>{betreiberVollstaendig ? <p>Wer die Seite betreibt und wie du uns erreichst, steht im <L zu="/impressum/">Impressum</L>. Über Hinweise auf Fehler freuen wir uns.</p> : <p>Die Angaben zum Betreiber und eine Kontaktadresse ergänzen wir in Kürze.</p>}</section>
  </>,
}

export const methodik: Seite = {
  pfad: '/methodik/', kurz: 'Quellen und Methodik', live: '2026-12-23',
  titel: () => 'So arbeiten wir: Quellen und Berechnung',
  beschreibung: () => 'Wie welchertagistheute.net Datum, Kalenderwoche, Feiertage und Mondphase berechnet, welche Quellen wir nutzen und wie wir Fehler korrigieren.',
  h1: () => 'Quellen und Methodik',
  inhalt: () => <>
    <p className="einleitung">Hier steht, woher unsere Angaben kommen und wie wir rechnen. Zuletzt geprüft am {GEPRUEFT}.</p>
    <section><h2>Datum und Uhrzeit</h2><p>Der heutige Tag wird bei jedem Aufruf auf unserem Server für die Zeitzone Europe/Berlin bestimmt. Er hängt nicht von der Uhr deines Geräts ab. Um Mitternacht deutscher Zeit springt er um, auch bei Sommerzeit.</p></section>
    <section><h2>Kalenderwoche und Tag des Jahres</h2><p>Kalenderwochen zählen wir nach ISO 8601. Die Woche beginnt am Montag, und Woche 1 enthält den ersten Donnerstag des Jahres. Deshalb kann der 1. Januar noch zur Woche 52 oder 53 des alten Jahres gehören.</p><p>Beim Tag des Jahres ist der 1. Januar Tag 1. Schaltjahre haben 366 Tage.</p></section>
    <section><h2>Feiertage</h2><p>Bewegliche Feiertage hängen am Osterdatum. Dieses berechnen wir mit der ergänzten Gaußschen Osterformel. Christi Himmelfahrt liegt 39 Tage nach Ostersonntag, Pfingstmontag 50 und Fronleichnam 60. Der Buß- und Bettag ist der Mittwoch vor dem 23. November.</p><p>Welcher Tag wo gilt, gleichen wir mit den Übersichten des <a href="https://www.dgb.de/service/ratgeber/feiertage/" rel="noopener">DGB</a> und von <a href="https://www.kalenderpedia.de/feiertage/feiertage-2027.html" rel="noopener">Kalenderpedia</a> ab. Verbindlich sind allein die Gesetze der Länder.</p></section>
    <section><h2>Aktionstage</h2><p>Wir unterscheiden zwei Gruppen. Tage der Vereinten Nationen stammen aus deren Kalender. Inoffizielle und nationale Tage übernehmen wir aus veröffentlichten Kalendern und Medienberichten. Bei vielen kuriosen Tagen ist nicht belegt, wer sie erfunden hat. Dann schreiben wir das dazu oder lassen die Herkunft offen.</p><ul>{Object.values(QUELLEN).map((q) => <li key={q.url}><a href={q.url} rel="noopener">{q.name}</a></li>)}</ul></section>
    <section><h2>Mondphase</h2><p>Die Mondphase schätzen wir aus der mittleren Länge des Mondmonats von rund 29,53 Tagen. Das Ergebnis kann um etwa einen Tag abweichen und eignet sich nicht für astronomische Zwecke.</p></section>
    <section><h2>Korrekturen</h2><p>Stellen wir einen Fehler fest, berichtigen wir die Seite und passen das Prüfdatum oben an.</p>{betreiberVollstaendig && <p>Du hast einen Fehler gefunden? Schreib uns über die Adresse im <L zu="/impressum/">Impressum</L>.</p>}</section>
  </>,
}

export const impressum: Seite = {
  pfad: '/impressum/', kurz: 'Impressum', live: '2026-12-23',
  titel: () => 'Impressum', beschreibung: () => 'Impressum und Anbieterkennzeichnung von welchertagistheute.net.', h1: () => 'Impressum',
  inhalt: () => <>
    <section><h2>Anbieter</h2><Betreiber /></section>
    <section><h2>Haftung für Inhalte und Links</h2><p>Wir erstellen die Inhalte sorgfältig, übernehmen aber keine Gewähr für Richtigkeit und Vollständigkeit. Die Angaben zu Feiertagen und Fristen ersetzen keine Rechtsberatung. Für Inhalte verlinkter Seiten sind deren Betreiber verantwortlich.</p></section>
  </>,
}

export const datenschutz: Seite = {
  pfad: '/datenschutz/', kurz: 'Datenschutz', live: '2026-12-23', noindex: !betreiberVollstaendig,
  titel: () => 'Datenschutzerklärung', beschreibung: () => 'Welche Daten beim Besuch von welchertagistheute.net verarbeitet werden: Hosting, Rechner und Nutzungsmessung nur mit deiner Zustimmung.', h1: () => 'Datenschutzerklärung',
  inhalt: () => <>
    <p className="einleitung">Ohne deine Zustimmung setzt diese Website keine Cookies und misst nicht, wie du sie nutzt. Werbung zeigen wir nicht. Stand: {GEPRUEFT}.</p>
    <section><h2>Verantwortlich</h2><Betreiber /></section>
    <section><h2>Hosting und Server-Protokolle</h2><p>Die Website läuft bei Vercel Inc. (USA). Beim Aufruf verarbeitet Vercel technisch notwendige Daten, vor allem IP-Adresse, Zeitpunkt, aufgerufene Seite und Angaben zum Browser. Das ist nötig, um die Seite auszuliefern und Angriffe abzuwehren.</p><p>Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Unser berechtigtes Interesse liegt im sicheren Betrieb der Website. Dabei können Daten in die USA übertragen werden. Einzelheiten stehen in der <a href="https://vercel.com/legal/privacy-policy" rel="noopener">Datenschutzerklärung von Vercel</a>.</p></section>
    <section><h2>Eingaben in den Rechnern</h2><p>Daten, die du in einen Rechner eingibst, werden als Teil der Webadresse an den Server geschickt und dort zur Berechnung genutzt. Wir legen sie nicht in einer Datenbank ab. Sie können aber in den oben genannten Server-Protokollen stehen.</p></section>
    <section><h2>Schriften und externe Inhalte</h2><p>Schriften werden von unserem eigenen Server geladen. Es besteht dabei keine Verbindung zu Google. Externe Seiten werden erst aufgerufen, wenn du einen Link anklickst.</p></section>
    <section><h2>Nutzungsmessung mit Google</h2><p>Wenn du im Banner zustimmst, laden wir den Google Tag Manager und darüber Google Analytics. Anbieter ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Vorher wird keine Verbindung zu diesen Diensten aufgebaut.</p><p>Google Analytics setzt Cookies wie <code>_ga</code> und verarbeitet zum Beispiel aufgerufene Seiten, ungefähren Standort, Angaben zu Gerät und Browser sowie die Herkunft des Besuchs. So sehen wir, welche Seiten gebraucht werden. Daten können dabei an Google LLC in die USA übertragen werden.</p><p>Rechtsgrundlage ist deine Einwilligung nach Art. 6 Abs. 1 Buchst. a DSGVO und § 25 Abs. 1 TDDDG. Du kannst sie jederzeit für die Zukunft widerrufen: Klicke unten auf der Seite auf „Cookie-Einstellungen“ und dann auf „Ablehnen“. Mehr steht in der <a href="https://policies.google.com/privacy?hl=de" rel="noopener">Datenschutzerklärung von Google</a>.</p></section>
    <section><h2>Deine Auswahl im Banner</h2><p>Ob du zugestimmt oder abgelehnt hast, speichern wir für 180 Tage im lokalen Speicher deines Browsers. Das ist nötig, damit wir nicht bei jedem Aufruf erneut fragen (§ 25 Abs. 2 Nr. 2 TDDDG).</p></section>
    <section><h2>Deine Rechte</h2><p>Du hast nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Einer Verarbeitung auf Grundlage berechtigter Interessen kannst du widersprechen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p></section>
  </>,
}
