import { Fragen, L, Tabelle } from '../components/ui'
import { datum, differenz, iso, jahr, kalenderwoche, lang, lesen, plus, voll, wochentag } from '../lib/datum'
import type { Seite } from '../lib/typen'

const ganz = (w: string | undefined, max: number) => (w && /^\d{1,6}$/.test(w) && Number(w) <= max ? Number(w) : null)
const teile = (tage: number) => { const w = Math.floor(tage / 7), r = tage % 7; return `${w} ${w === 1 ? 'Woche' : 'Wochen'}${r ? ` und ${r} ${r === 1 ? 'Tag' : 'Tage'}` : ''}` }

export const datumsrechner: Seite = {
  pfad: '/datumsrechner/', kurz: 'Datumsrechner', live: '2026-12-23', werkzeug: true,
  titel: () => 'Datumsrechner: Welcher Tag ist in 100 Tagen?',
  beschreibung: (c) => `In 100 Tagen ist ${voll(plus(c.heute, 100))}. Tage addieren, abziehen oder den Abstand zwischen zwei Daten berechnen.`,
  h1: () => 'Datumsrechner',
  inhalt: ({ heute, q }) => {
    const start = lesen(q.start) ?? heute
    const n = ganz(q.tage, 100000) ?? 100
    const zurueck = q.richtung === 'minus'
    const ziel = plus(start, zurueck ? -n : n)
    const von = lesen(q.von) ?? heute
    const bis = lesen(q.bis) ?? datum(jahr(heute) + 1, 1, 1)
    const abstand = differenz(von, bis), a = Math.abs(abstand)
    let werktage = 0
    if (a <= 40000) for (let i = 0, t = abstand < 0 ? bis : von; i < a; i++, t = plus(t, 1)) if (t.getUTCDay() % 6) werktage++
    const heuteStart = iso(start) === iso(heute)
    return <>
      <p className="einleitung">In 100 Tagen ist {voll(plus(heute, 100))}. Gerechnet ab heute, dem {lang(heute)}.</p>
      <section id="addieren">
        <h2>Tage dazuzählen oder abziehen</h2>
        <form className="rechner" action="/datumsrechner/#addieren">
          <label>Startdatum<input type="date" name="start" defaultValue={iso(start)} required /></label>
          <label>Richtung<select name="richtung" defaultValue={zurueck ? 'minus' : 'plus'}><option value="plus">Tage dazu</option><option value="minus">Tage zurück</option></select></label>
          <label>Anzahl Tage<input type="number" name="tage" min={0} max={100000} defaultValue={n} required /></label>
          <button>Datum berechnen</button>
        </form>
        <p className="ergebnis" role="status">{heuteStart ? 'Heute' : lang(start)} {zurueck ? 'minus' : 'plus'} {n} {n === 1 ? 'Tag' : 'Tage'}: <strong>{voll(ziel)}</strong> (Kalenderwoche {kalenderwoche(ziel).woche})</p>
      </section>
      <section id="abstand">
        <h2>Tage zwischen zwei Daten</h2>
        <form className="rechner" action="/datumsrechner/#abstand">
          <label>Von<input type="date" name="von" defaultValue={iso(von)} required /></label>
          <label>Bis<input type="date" name="bis" defaultValue={iso(bis)} required /></label>
          <button>Abstand berechnen</button>
        </form>
        <p className="ergebnis" role="status">Vom {lang(von)} bis zum {lang(bis)}: <strong>{a} {a === 1 ? 'Tag' : 'Tage'}</strong>, das sind {teile(a)}{a <= 40000 && <>, davon {werktage} Tage von Montag bis Freitag</>}.</p>
        <p className="klein-text">Der Starttag zählt mit, der Endtag nicht. Feiertage sind nicht abgezogen.</p>
      </section>
      <section>
        <h2>Welcher Tag ist in … Tagen?</h2>
        <Tabelle kopf={['Zeitraum', 'Datum ab heute', 'Datum vor heute']} zeilen={[7, 10, 14, 21, 28, 30, 45, 50, 60, 90, 100, 120, 150, 180, 200, 250, 300, 365, 500, 1000].map((t) => [`${t} Tage`, voll(plus(heute, t)), voll(plus(heute, -t))])} />
      </section>
      <section>
        <h2>Tage, Wochen und Monate sind nicht dasselbe</h2>
        <p>Eine Woche hat immer sieben Tage. Deshalb fällt „in 4 Wochen“ auf denselben Wochentag wie heute, also {wochentag(heute)}. Ein Monat hat dagegen 28 bis 31 Tage. 90 Tage und drei Monate ergeben darum meist unterschiedliche Termine.</p>
        <p>Bei Verträgen und Kündigungen kommt es auf den genauen Wortlaut an. Der Rechner zählt nur Kalendertage und ersetzt keine Rechtsberatung. Freie Tage findest du unter <L zu="/feiertage/2027/">Feiertage 2027</L>.</p>
      </section>
      <Fragen liste={[
        ['Welcher Tag ist in 100 Tagen?', `Von heute an gerechnet: ${voll(plus(heute, 100))}.`],
        ['Zählt der heutige Tag mit?', 'Nein. „In 1 Tag“ bedeutet morgen. Der erste gezählte Tag ist also der Tag nach dem Startdatum.'],
        ['Berücksichtigt der Rechner Schaltjahre?', 'Ja. Der 29. Februar wird in Schaltjahren wie 2028 automatisch mitgezählt.'],
      ]} />
    </>
  },
}
