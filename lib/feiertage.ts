import { datum, ersterAdvent, ostern, plus, nterWochentag } from './datum.ts'

export const LAENDER = {
  BW: 'Baden-Württemberg', BY: 'Bayern', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg',
  HE: 'Hessen', MV: 'Mecklenburg-Vorpommern', NI: 'Niedersachsen', NW: 'Nordrhein-Westfalen',
  RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen', ST: 'Sachsen-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thüringen',
} as const
export type Land = keyof typeof LAENDER
export const KUERZEL = Object.keys(LAENDER) as Land[]

export type Feiertag = { name: string; datum: Date; laender: Land[]; hinweis?: string }

/** Gesetzliche Feiertage nach heutiger Rechtslage (gültig ab 2023). */
export function feiertage(j: number): Feiertag[] {
  const o = ostern(j)
  const bussUndBettag = plus(ersterAdvent(j), -11)
  const alle = KUERZEL
  return [
    { name: 'Neujahr', datum: datum(j, 1, 1), laender: alle },
    { name: 'Heilige Drei Könige', datum: datum(j, 1, 6), laender: ['BW', 'BY', 'ST'] as Land[] },
    { name: 'Internationaler Frauentag', datum: datum(j, 3, 8), laender: ['BE', 'MV'] as Land[] },
    { name: 'Karfreitag', datum: plus(o, -2), laender: alle },
    { name: 'Ostersonntag', datum: o, laender: ['BB'] as Land[] },
    { name: 'Ostermontag', datum: plus(o, 1), laender: alle },
    { name: 'Tag der Arbeit', datum: datum(j, 5, 1), laender: alle },
    { name: 'Christi Himmelfahrt', datum: plus(o, 39), laender: alle },
    { name: 'Pfingstsonntag', datum: plus(o, 49), laender: ['BB'] as Land[] },
    { name: 'Pfingstmontag', datum: plus(o, 50), laender: alle },
    { name: 'Fronleichnam', datum: plus(o, 60), laender: ['BW', 'BY', 'HE', 'NW', 'RP', 'SL'] as Land[], hinweis: 'Dazu einzelne Gemeinden in Sachsen und Thüringen.' },
    { name: 'Mariä Himmelfahrt', datum: datum(j, 8, 15), laender: ['BY', 'SL'] as Land[], hinweis: 'In Bayern nur in Gemeinden mit überwiegend katholischer Bevölkerung.' },
    { name: 'Weltkindertag', datum: datum(j, 9, 20), laender: ['TH'] as Land[] },
    { name: 'Tag der Deutschen Einheit', datum: datum(j, 10, 3), laender: alle },
    { name: 'Reformationstag', datum: datum(j, 10, 31), laender: ['BB', 'HB', 'HH', 'MV', 'NI', 'SN', 'ST', 'SH', 'TH'] as Land[] },
    { name: 'Allerheiligen', datum: datum(j, 11, 1), laender: ['BW', 'BY', 'NW', 'RP', 'SL'] as Land[] },
    { name: 'Buß- und Bettag', datum: bussUndBettag, laender: ['SN'] as Land[] },
    { name: '1. Weihnachtstag', datum: datum(j, 12, 25), laender: alle },
    { name: '2. Weihnachtstag', datum: datum(j, 12, 26), laender: alle },
  ].sort((a, b) => a.datum.getTime() - b.datum.getTime())
}

export const bundesweit = (f: Feiertag) => f.laender.length === 16
export const wo = (f: Feiertag) => (bundesweit(f) ? 'bundesweit' : f.laender.map((l) => LAENDER[l]).join(', '))

export const feiertageAm = (d: Date) => feiertage(d.getUTCFullYear()).filter((f) => f.datum.getTime() === d.getTime())

/** Kommende Feiertage nach dem Tag d. */
export function kommende(d: Date, land?: Land) {
  const j = d.getUTCFullYear()
  return [...feiertage(j), ...feiertage(j + 1)].filter((f) => f.datum > d && (!land || f.laender.includes(land)))
}

/** Gesetzliche Feiertage in Österreich. */
export function feiertageAT(j: number) {
  const o = ostern(j)
  return [
    ['Neujahr', datum(j, 1, 1)], ['Heilige Drei Könige', datum(j, 1, 6)], ['Ostermontag', plus(o, 1)],
    ['Staatsfeiertag', datum(j, 5, 1)], ['Christi Himmelfahrt', plus(o, 39)], ['Pfingstmontag', plus(o, 50)],
    ['Fronleichnam', plus(o, 60)], ['Mariä Himmelfahrt', datum(j, 8, 15)], ['Nationalfeiertag', datum(j, 10, 26)],
    ['Allerheiligen', datum(j, 11, 1)], ['Mariä Empfängnis', datum(j, 12, 8)], ['Christtag', datum(j, 12, 25)],
    ['Stefanitag', datum(j, 12, 26)],
  ] as [string, Date][]
}

/** Bekannte Fest- und Brauchtumstage, die kein gesetzlicher Feiertag sind. */
export function festtage(j: number): [string, Date][] {
  const o = ostern(j)
  const a = ersterAdvent(j)
  return [
    ['Valentinstag', datum(j, 2, 14)], ['Weiberfastnacht', plus(o, -52)], ['Rosenmontag', plus(o, -48)],
    ['Faschingsdienstag', plus(o, -47)], ['Aschermittwoch', plus(o, -46)], ['Palmsonntag', plus(o, -7)],
    ['Gründonnerstag', plus(o, -3)], ['Karsamstag', plus(o, -1)], ['Ostersonntag', o], ['Weißer Sonntag', plus(o, 7)],
    ['Muttertag', nterWochentag(j, 5, 0, 2)], ['Vatertag', plus(o, 39)], ['Pfingstsonntag', plus(o, 49)],
    ['Beginn der Sommerzeit', nterWochentag(j, 3, 0, -1)], ['Ende der Sommerzeit', nterWochentag(j, 10, 0, -1)],
    ['Halloween', datum(j, 10, 31)], ['Allerseelen', datum(j, 11, 2)], ['Martinstag', datum(j, 11, 11)],
    ['Volkstrauertag', plus(a, -14)], ['Totensonntag', plus(a, -7)], ['1. Advent', a], ['2. Advent', plus(a, 7)],
    ['3. Advent', plus(a, 14)], ['4. Advent', plus(a, 21)], ['Nikolaustag', datum(j, 12, 6)],
    ['Heiligabend', datum(j, 12, 24)], ['Silvester', datum(j, 12, 31)],
  ]
}
export const festtageAm = (d: Date) => festtage(d.getUTCFullYear()).filter(([, t]) => t.getTime() === d.getTime()).map(([n]) => n)
