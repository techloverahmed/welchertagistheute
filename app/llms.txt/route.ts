import { heuteInBerlin } from '../../lib/datum'
import { ALLE, istLive } from '../../lib/seiten'
import { SITE } from '../../lib/site'

export const dynamic = 'force-dynamic'

export function GET() {
  const c = { heute: heuteInBerlin(), q: {} }
  const zeilen = ALLE.filter((s) => istLive(s) && !s.noindex).map((s) => `- [${s.h1(c)}](${SITE}${s.pfad}): ${s.beschreibung(c)}`)
  return new Response(`# Welcher Tag ist heute\n\n> Datum, Feiertage und Aktionstage für Deutschland, berechnet für die Zeitzone Europe/Berlin.\n\n${zeilen.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
