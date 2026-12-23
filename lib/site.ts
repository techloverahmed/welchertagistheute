export const SITE = 'https://welchertagistheute.net'
export const NAME = 'Welcher Tag ist heute'
export const GEPRUEFT = '23. Dezember 2026'

// Betreiberangaben für Impressum und Datenschutz. Sobald Name, Anschrift und
// E-Mail eingetragen sind, erscheinen Impressum und alle Links darauf von selbst.
export const BETREIBER = {
  name: '',
  anschrift: [] as string[],
  email: '',
  telefon: '',
}
export const betreiberVollstaendig = Boolean(BETREIBER.name && BETREIBER.anschrift.length && BETREIBER.email)

// Google Tag Manager. Wird erst nach Zustimmung im Banner geladen. Leer lassen schaltet Banner und Tracking ab.
// Der Container enthält bereits die Analytics-ID G-LT4TJJJ090. Kein zusätzliches gtag.js einbauen, sonst zählen Aufrufe doppelt.
export const GTM_ID = 'GTM-54V6WZ9M'
