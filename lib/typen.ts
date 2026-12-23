import type { ReactNode } from 'react'

export type Kontext = { heute: Date; q: Record<string, string | undefined> }
export type Seite = {
  pfad: string
  kurz: string
  /** Pfad des übergeordneten Hubs für Breadcrumb und Silo-Links. */
  hub?: string
  /** Ab diesem Tag (Berliner Zeit) ist die Seite erreichbar, verlinkt und in der Sitemap. */
  live: string
  titel: (c: Kontext) => string
  beschreibung: (c: Kontext) => string
  h1: (c: Kontext) => string
  inhalt: (c: Kontext) => ReactNode
  noindex?: boolean
  werkzeug?: boolean
}
