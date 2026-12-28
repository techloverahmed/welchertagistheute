import { datum, differenz, gleich, plus } from './datum.ts'
import { feiertage, type Land } from './feiertage.ts'

export type Block = { von: Date; bis: Date; urlaub: Date[]; tage: number; anlass: string[] }

/**
 * Freie Zeiträume im Jahr j, die mit einem freien Tag beginnen und enden und mindestens einen
 * Feiertag von Montag bis Freitag enthalten. Urlaubstage füllen nur die Lücken dazwischen.
 */
export function bloecke(j: number, land: Land, maxUrlaub = 10): Block[] {
  const liste = [...feiertage(j), ...feiertage(j + 1)].filter((f) => f.laender.includes(land))
  const wochenende = (d: Date) => d.getUTCDay() % 6 === 0
  const frei = (d: Date) => wochenende(d) || liste.some((f) => gleich(f.datum, d))
  const beginn = datum(j, 1, 1), ende = datum(j, 12, 31), erg: Block[] = []
  for (let von = beginn; von <= ende; von = plus(von, 1)) {
    if (!frei(von) || (von > beginn && frei(plus(von, -1)))) continue
    const urlaub: Date[] = []
    for (let bis = von; ; bis = plus(bis, 1)) {
      if (!frei(bis)) {
        if (urlaub.length === maxUrlaub || bis > ende) break
        urlaub.push(bis)
      } else if (!frei(plus(bis, 1))) {
        const anlass = liste.filter((f) => f.datum >= von && f.datum <= bis && !wochenende(f.datum)).map((f) => f.name)
        if (anlass.length) erg.push({ von, bis, urlaub: [...urlaub], tage: differenz(von, bis) + 1, anlass })
      }
    }
  }
  return erg
}

/** Zeiträume, in denen jeder Urlaubstag mindestens zwei freie Tage bringt. */
export const lohnend = (j: number, land: Land) => bloecke(j, land).filter((b) => b.urlaub.length > 0 && b.tage >= 2 * b.urlaub.length)
/** Verlängerte Wochenenden ohne Urlaub. */
export const langeWochenenden = (j: number, land: Land) => bloecke(j, land, 0).filter((b) => b.tage >= 3)
