import type { MetadataRoute } from 'next'
import { heuteInBerlin, iso } from '../lib/datum'
import { ALLE, istLive } from '../lib/seiten'
import { SITE } from '../lib/site'

export const dynamic = 'force-dynamic'

// Seiten, deren Inhalt sich nicht täglich ändert, behalten ihr Veröffentlichungsdatum.
const FEST = ['/feiertage/2027/', '/ratgeber/brueckentage-2027/', '/ratgeber/ramadan-2027/', '/ueber-uns/', '/methodik/', '/impressum/', '/datenschutz/']

export default function sitemap(): MetadataRoute.Sitemap {
  const heute = iso(heuteInBerlin())
  return ALLE.filter((s) => istLive(s) && !s.noindex).map((s) => ({ url: SITE + s.pfad, lastModified: FEST.includes(s.pfad) ? s.live : heute }))
}
