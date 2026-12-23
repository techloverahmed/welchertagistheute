// Alle Tage sind Date-Objekte um 00:00 UTC. So gibt es keine Fehler durch Sommerzeit.
export const TAG = 86_400_000
export const WOCHENTAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']
export const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

export const datum = (jahr: number, monat: number, tag: number) => new Date(Date.UTC(jahr, monat - 1, tag))
export const plus = (d: Date, tage: number) => new Date(d.getTime() + tage * TAG)
export const differenz = (von: Date, bis: Date) => Math.round((bis.getTime() - von.getTime()) / TAG)
export const iso = (d: Date) => d.toISOString().slice(0, 10)
export const gleich = (a: Date, b: Date) => a.getTime() === b.getTime()

/** Der aktuelle Kalendertag in Deutschland. */
export function heuteInBerlin(jetzt = new Date()) {
  const teile = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(jetzt)
  return new Date(`${teile}T00:00:00Z`)
}

/** Liest JJJJ-MM-TT und lehnt unmögliche Tage wie den 30. Februar ab. */
export function lesen(wert: unknown) {
  if (typeof wert !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(wert)) return null
  const d = new Date(`${wert}T00:00:00Z`)
  return !isNaN(d.getTime()) && iso(d) === wert && d.getUTCFullYear() >= 1583 ? d : null
}

export const jahr = (d: Date) => d.getUTCFullYear()
export const wochentag = (d: Date) => WOCHENTAGE[d.getUTCDay()]
export const monat = (d: Date) => MONATE[d.getUTCMonth()]
export const zwei = (n: number) => String(n).padStart(2, '0')
/** 23. Dezember 2026 */
export const lang = (d: Date) => `${d.getUTCDate()}. ${monat(d)} ${jahr(d)}`
/** Mittwoch, 23. Dezember 2026 */
export const voll = (d: Date) => `${wochentag(d)}, ${lang(d)}`
/** 23.12.2026 */
export const kurz = (d: Date) => `${zwei(d.getUTCDate())}.${zwei(d.getUTCMonth() + 1)}.${jahr(d)}`

export const istSchaltjahr = (j: number) => (j % 4 === 0 && j % 100 !== 0) || j % 400 === 0
export const tageImJahr = (j: number) => (istSchaltjahr(j) ? 366 : 365)
export const tagDesJahres = (d: Date) => differenz(datum(jahr(d), 1, 1), d) + 1

/** Kalenderwoche nach ISO 8601: Woche 1 enthält den ersten Donnerstag des Jahres. */
export function kalenderwoche(d: Date) {
  const donnerstag = plus(d, 3 - ((d.getUTCDay() + 6) % 7))
  const j = jahr(donnerstag)
  return { woche: 1 + Math.floor(differenz(datum(j, 1, 1), donnerstag) / 7), jahr: j }
}

/** n-ter Wochentag im Monat (0 = Sonntag). n = -1 meint den letzten. */
export function nterWochentag(j: number, m: number, wt: number, n: number) {
  if (n > 0) {
    const erster = datum(j, m, 1)
    return plus(erster, ((wt - erster.getUTCDay() + 7) % 7) + (n - 1) * 7)
  }
  const letzter = new Date(Date.UTC(j, m, 0))
  return plus(letzter, -((letzter.getUTCDay() - wt + 7) % 7))
}

/** Ostersonntag nach der Gaußschen Osterformel in der Fassung von Lichtenberg. */
export function ostern(j: number) {
  const k = Math.floor(j / 100)
  const m = 15 + Math.floor((3 * k + 3) / 4) - Math.floor((8 * k + 13) / 25)
  const s = 2 - Math.floor((3 * k + 3) / 4)
  const a = j % 19
  const d = (19 * a + m) % 30
  const r = Math.floor((d + Math.floor(a / 11)) / 29)
  const og = 21 + d - r
  const sz = 7 - ((j + Math.floor(j / 4) + s) % 7)
  return plus(datum(j, 3, 1), og + 7 - ((og - sz) % 7) - 1)
}

/** 1. Advent: vierter Sonntag vor dem 25. Dezember. */
export const ersterAdvent = (j: number) => plus(datum(j, 12, 24), -datum(j, 12, 24).getUTCDay() - 21)

/** Mondphase aus dem mittleren synodischen Monat, auf etwa einen Tag genau. */
export function mondphase(d: Date) {
  const monatslaenge = 29.530588853
  const alter = ((((d.getTime() + TAG / 2 - Date.UTC(2000, 0, 6, 18, 14)) / TAG) % monatslaenge) + monatslaenge) % monatslaenge
  const namen = ['Neumond', 'zunehmende Sichel', 'erstes Viertel', 'zunehmender Mond', 'Vollmond', 'abnehmender Mond', 'letztes Viertel', 'abnehmende Sichel']
  return namen[Math.round((alter / monatslaenge) * 8) % 8]
}
