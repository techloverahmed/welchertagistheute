import { heuteInBerlin, iso } from './datum'
import { betreiberVollstaendig } from './site'
import type { Seite } from './typen'
import { datumHeute, gesternSeite, morgenSeite, start, tagDesJahresSeite } from '../seiten/heute'
import { datumsrechner } from '../seiten/rechner'
import * as feiertage from '../seiten/feiertage'
import * as aktionstage from '../seiten/aktionstage'
import * as zaehler from '../seiten/zaehler'
import * as ratgeber from '../seiten/ratgeber'
import * as recht from '../seiten/recht'

// Neue Seite veröffentlichen: hier eintragen. Das Feld `live` der Seite steuert, ab wann
// sie erreichbar ist und in Menü, Silo-Links und Sitemap erscheint.
export const ALLE: Seite[] = [
  start, datumHeute, tagDesJahresSeite, morgenSeite, gesternSeite, datumsrechner,
  feiertage.hub, feiertage.heuteFeiertag, feiertage.jahr2027, feiertage.silvester, feiertage.karneval, feiertage.weisserSonntag,
  aktionstage.hub, aktionstage.januar, aktionstage.februar, aktionstage.gegenteiltag,
  zaehler.hub, zaehler.dschungelcamp, zaehler.ramadan, zaehler.fastenzeit,
  ratgeber.brueckentage, ratgeber.ramadan2027, ratgeber.narrenzeit,
  recht.ueberUns, recht.methodik, recht.datenschutz,
  ...(betreiberVollstaendig ? [recht.impressum] : []),
]

export const istLive = (s: Seite, heute = heuteInBerlin()) => s.live <= iso(heute)
export const finde = (pfad: string) => ALLE.find((s) => s.pfad === pfad && istLive(s))

const HEUTE_SILO = ['/', '/datum-heute/', '/tag-des-jahres/', '/morgen/', '/gestern/', '/datumsrechner/']

/** Verwandte Seiten im selben Silo. */
export function verwandte(s: Seite) {
  const live = ALLE.filter((x) => istLive(x) && x.pfad !== s.pfad)
  if (HEUTE_SILO.includes(s.pfad)) return live.filter((x) => HEUTE_SILO.includes(x.pfad) || x.pfad === '/feiertage/heute/')
  const hub = s.hub ?? s.pfad
  return live.filter((x) => x.pfad === hub || x.hub === hub || x.hub === s.pfad)
}
