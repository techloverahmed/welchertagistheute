import { ImageResponse } from 'next/og'
import { heuteInBerlin, jahr, monat, wochentag } from '../lib/datum'

export const dynamic = 'force-dynamic'
export const alt = 'Kalenderblatt mit dem heutigen Datum'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Bild() {
  const d = heuteInBerlin()
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0f3b4c', padding: 80 }}>
      <div style={{ display: 'flex', flexDirection: 'column', color: '#fff', fontSize: 76, lineHeight: 1.15, width: 560 }}>Welcher Tag ist heute?</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#fff', color: d.getUTCDay() === 0 ? '#c4161c' : '#12222a', width: 420, padding: 34 }}>
        <div style={{ display: 'flex', fontSize: 36 }}>{`${monat(d)} ${jahr(d)}`}</div>
        <div style={{ display: 'flex', fontSize: 250, lineHeight: 1.1 }}>{String(d.getUTCDate())}</div>
        <div style={{ display: 'flex', fontSize: 52 }}>{wochentag(d)}</div>
      </div>
    </div>, size)
}
