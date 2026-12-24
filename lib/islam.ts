import { differenz, jahr, plus } from './datum.ts'

const MONATE_ISLAM = ['Muharram', 'Safar', 'Rabi al-auwal', 'Rabi ath-thani', 'Dschumada al-ula', 'Dschumada th-thaniya', 'Radschab', 'Schaban', 'Ramadan', 'Schawwal', 'Dhu l-qada', 'Dhu l-hiddscha']
const format = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** Datum im Umm-al-Qura-Kalender, für den hellen Tag. Der islamische Tag beginnt schon am Vorabend. */
export function islamisch(d: Date) {
  const teil = (typ: string) => parseInt(format.formatToParts(d).find((t) => t.type === typ)!.value, 10)
  return { tag: teil('day'), monat: teil('month'), jahr: teil('year') }
}
export const islamischLang = (d: Date) => { const i = islamisch(d); return `${i.tag}. ${MONATE_ISLAM[i.monat - 1]} ${i.jahr}` }

const TAGE: Record<string, [string, string]> = {
  '1-1': ['Islamisches Neujahr', '1. Muharram'],
  '1-10': ['Aschura', '10. Muharram'],
  '3-12': ['Geburtstag des Propheten (Mawlid)', '12. Rabi al-auwal'],
  '7-27': ['Nacht der Himmelsreise (Lailat al-Miradsch)', '27. Radschab'],
  '8-15': ['Nacht der Vergebung (Lailat al-Baraa)', '15. Schaban'],
  '9-1': ['Beginn des Ramadan', '1. Ramadan'],
  '9-27': ['Nacht der Bestimmung (Lailat al-Qadr)', '27. Ramadan'],
  '10-1': ['Ramadanfest, erster Tag', '1. Schawwal'],
  '12-10': ['Opferfest, erster Tag', '10. Dhu l-hiddscha'],
}
/** Besonderer Tag im islamischen Kalender, sonst undefined. */
export function islamischerTag(d: Date) {
  const i = islamisch(d), t = TAGE[`${i.monat}-${i.tag}`]
  return t && { name: t[0], regel: t[1], datum: d, nacht: t[0].startsWith('Nacht') }
}
export const islamischeTage = (ab: Date, tage = 365) => Array.from({ length: tage }, (_, n) => islamischerTag(plus(ab, n))).filter((t) => t !== undefined)

/** Laufender oder nächster Ramadan nach dem Umm-al-Qura-Kalender. */
export function ramadan(d: Date) {
  let start = d
  if (islamisch(d).monat === 9) start = plus(d, 1 - islamisch(d).tag)
  else while (islamisch(start).monat !== 9) start = plus(start, 1)
  let fest = plus(start, 29)
  if (islamisch(fest).monat === 9) fest = plus(fest, 1)
  return { start, ende: plus(fest, -1), fest, laenge: differenz(start, fest), jahr: jahr(start) }
}
/** Die nächsten Ramadan-Monate ab dem laufenden oder kommenden. */
export function ramadanListe(d: Date, anzahl: number) {
  const liste = [ramadan(d)]
  while (liste.length < anzahl) liste.push(ramadan(plus(liste.at(-1)!.fest, 1)))
  return liste
}
