import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { L } from '../../components/ui'
import { heuteInBerlin, iso } from '../../lib/datum'
import { finde, verwandte } from '../../lib/seiten'
import { NAME, SITE } from '../../lib/site'

type Props = { params: Promise<{ slug?: string[] }>; searchParams: Promise<Record<string, string | string[] | undefined>> }

async function laden({ params, searchParams }: Props) {
  await connection() // Das Datum entsteht bei jedem Aufruf neu, nie aus einem Cache.
  const { slug } = await params
  const seite = finde(slug?.length ? `/${slug.join('/')}/` : '/')
  if (!seite) notFound()
  const roh = await searchParams
  const q = Object.fromEntries(Object.entries(roh).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]))
  return { seite, c: { heute: heuteInBerlin(), q } }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { seite, c } = await laden(props)
  const title = seite.titel(c), description = seite.beschreibung(c)
  return {
    title, description,
    alternates: { canonical: seite.pfad },
    robots: seite.noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    openGraph: { title, description, url: seite.pfad, siteName: NAME, locale: 'de_DE', type: 'website', images: [{ url: '/opengraph-image/', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: ['/opengraph-image/'] },
  }
}

export default async function Page(props: Props) {
  const { seite, c } = await laden(props)
  const hub = seite.hub ? finde(seite.hub) : undefined
  const krumen = [finde('/')!, ...(hub ? [hub] : []), ...(seite.pfad === '/' ? [] : [seite])]
  const url = SITE + seite.pfad
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, inLanguage: 'de-DE' },
      {
        '@type': 'WebPage', '@id': url, url, name: seite.titel(c), description: seite.beschreibung(c), inLanguage: 'de-DE',
        isPartOf: { '@id': `${SITE}/#website` }, datePublished: seite.live, dateModified: iso(c.heute),
      },
      ...(krumen.length > 1 ? [{ '@type': 'BreadcrumbList', itemListElement: krumen.map((k, i) => ({ '@type': 'ListItem', position: i + 1, name: k.kurz, item: SITE + k.pfad })) }] : []),
      ...(seite.werkzeug ? [{ '@type': 'WebApplication', name: seite.h1(c), url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } }] : []),
    ],
  }
  return (
    <main id="inhalt" data-tag={iso(c.heute)}>
      {krumen.length > 1 && (
        <nav className="krumen" aria-label="Brotkrumen"><ol>{krumen.map((k, i) => <li key={k.pfad}>{i < krumen.length - 1 ? <L zu={k.pfad}>{k.kurz}</L> : <span aria-current="page">{k.kurz}</span>}</li>)}</ol></nav>
      )}
      <h1>{seite.h1(c)}</h1>
      {seite.inhalt(c)}
      {seite.pfad !== '/' && verwandte(seite).length > 0 && (
        <nav className="verwandt" aria-label="Verwandte Seiten"><h2>Passend dazu</h2><ul>{verwandte(seite).map((v) => <li key={v.pfad}><L zu={v.pfad}>{v.pfad === '/' ? 'Welcher Tag ist heute?' : v.kurz}</L></li>)}</ul></nav>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </main>
  )
}
