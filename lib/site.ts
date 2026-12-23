export const SITE = 'https://welchertagistheute.net'
export const NAME = 'Welcher Tag ist heute'
export const GEPRUEFT = '23. Dezember 2026'

// Betreiberangaben für Impressum und Datenschutz. Solange sie fehlen, bleibt die Impressum-Seite auf noindex.
export const BETREIBER = {
  name: '',
  anschrift: [] as string[],
  email: '',
  telefon: '',
}
export const betreiberVollstaendig = Boolean(BETREIBER.name && BETREIBER.anschrift.length && BETREIBER.email)
