import { TAG } from './datum.ts'

const rad = Math.PI / 180

/**
 * Uhrzeiten (als Date), zu denen die Sonne am Tag d den Höhenwinkel `hoehe` erreicht, morgens und abends.
 * Vereinfachte Sonnenformel, auf etwa zwei Minuten genau. -0,833 Grad ist Auf- und Untergang, -18 Grad die Morgendämmerung.
 */
export function sonne(d: Date, breite: number, laenge: number, hoehe = -0.833) {
  const zeit = (abends: boolean) => {
    let t = d.getTime() + TAG / 2
    for (let i = 0; i < 3; i++) {
      const n = (t - Date.UTC(2000, 0, 1, 12)) / TAG
      const g = (357.529 + 0.98560028 * n) * rad, q = 280.459 + 0.98564736 * n
      const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad, e = 23.439 * rad
      const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / rad
      const dekl = Math.asin(Math.sin(e) * Math.sin(l))
      const gleichung = ((((q - ra) % 360) + 540) % 360) - 180 // Zeitgleichung in Grad
      const mittag = d.getTime() + (180 - laenge - gleichung) / 360 * TAG
      const w = Math.acos((Math.sin(hoehe * rad) - Math.sin(breite * rad) * Math.sin(dekl)) / (Math.cos(breite * rad) * Math.cos(dekl))) / rad
      t = mittag + (abends ? 1 : -1) * w / 360 * TAG
    }
    return new Date(t)
  }
  return { morgens: zeit(false), abends: zeit(true) }
}
export const uhrzeit = (d: Date) => new Intl.DateTimeFormat('de-DE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' }).format(d)
