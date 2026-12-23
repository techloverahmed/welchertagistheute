import { iso, plus } from '../../lib/datum'
import { KUERZEL, LAENDER, feiertage, type Land } from '../../lib/feiertage'

export function GET(req: Request) {
  const p = new URL(req.url).searchParams
  const land = p.get('land') as Land
  const jahr = Number(p.get('jahr') ?? 2027)
  if (!KUERZEL.includes(land) || !Number.isInteger(jahr) || jahr < 2023 || jahr > 2050) return new Response('Bitte Bundesland und Jahr angeben.', { status: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  const tag = (d: Date) => iso(d).replaceAll('-', '')
  const zeilen = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//welchertagistheute.net//Feiertage//DE', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:Feiertage ${LAENDER[land]} ${jahr}`]
  for (const f of feiertage(jahr).filter((x) => x.laender.includes(land))) {
    zeilen.push('BEGIN:VEVENT', `UID:${tag(f.datum)}-${land}@welchertagistheute.net`, 'DTSTAMP:20261223T000000Z', `DTSTART;VALUE=DATE:${tag(f.datum)}`, `DTEND;VALUE=DATE:${tag(plus(f.datum, 1))}`, `SUMMARY:${f.name}`, 'TRANSP:TRANSPARENT', 'END:VEVENT')
  }
  zeilen.push('END:VCALENDAR', '')
  return new Response(zeilen.join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': `attachment; filename="feiertage-${land.toLowerCase()}-${jahr}.ics"`, 'X-Robots-Tag': 'noindex' } })
}
