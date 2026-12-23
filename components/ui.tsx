import Link from 'next/link'
import type { ReactNode } from 'react'
import { iso, jahr, kalenderwoche, monat, tagDesJahres, tageImJahr, voll, wochentag } from '../lib/datum'
import { bundesweit, feiertageAm } from '../lib/feiertage'
import { QUELLEN, offiziell, type Aktionstag } from '../lib/aktionstage'

/** Das Abreißkalender-Blatt. Sonntage und bundesweite Feiertage sind rot, wie im gedruckten Kalender. */
export function Blatt({ d, klein }: { d: Date; klein?: boolean }) {
  const frei = d.getUTCDay() === 0 || feiertageAm(d).some(bundesweit)
  const kw = kalenderwoche(d)
  return (
    <div className={`blatt${frei ? ' rot' : ''}${klein ? ' klein' : ''}`} aria-hidden="true">
      <div className="blatt-kopf"><span>{monat(d)}</span><span>{jahr(d)}</span></div>
      <div className="blatt-zahl">{d.getUTCDate()}</div>
      <div className="blatt-tag">{wochentag(d)}</div>
      <div className="blatt-fuss"><span>KW {kw.woche}</span><span>Tag {tagDesJahres(d)} von {tageImJahr(jahr(d))}</span></div>
    </div>
  )
}

export function Antwort({ d, children, daten }: { d: Date; children: ReactNode; daten?: [string, ReactNode][] }) {
  return (
    <section className="antwort">
      <Blatt d={d} />
      <div className="antwort-text">
        {children}
        {daten && <dl className="daten">{daten.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      </div>
    </section>
  )
}

export const Zeit = ({ d, children }: { d: Date; children?: ReactNode }) => <time dateTime={iso(d)}>{children ?? voll(d)}</time>

export function Tabelle({ kopf, zeilen, titel }: { kopf: string[]; zeilen: ReactNode[][]; titel?: string }) {
  return (
    <div className="tabelle" tabIndex={0} role="region" aria-label={titel ?? kopf.join(', ')}>
      <table>
        <thead><tr>{kopf.map((k) => <th key={k} scope="col">{k}</th>)}</tr></thead>
        <tbody>{zeilen.map((z, i) => <tr key={i}>{z.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export function Fragen({ liste }: { liste: [string, ReactNode][] }) {
  return (
    <section>
      <h2>Häufige Fragen</h2>
      {liste.map(([f, a]) => <div className="frage" key={f}><h3>{f}</h3><p>{a}</p></div>)}
    </section>
  )
}

export function Aktionen({ liste }: { liste: Aktionstag[] }) {
  if (!liste.length) return <p>Für diesen Tag steht noch kein geprüfter Aktionstag in unserer Datenbank.</p>
  return (
    <ul className="aktionen">
      {liste.map((a) => (
        <li key={a.name}>
          <strong>{a.name}</strong>
          {a.text && <p>{a.text}</p>}
          <small>{offiziell(a) ? 'Tag der Vereinten Nationen' : 'Inoffizieller oder nationaler Tag'}, Quelle: <a href={QUELLEN[a.quelle].url} rel="noopener">{QUELLEN[a.quelle].name}</a></small>
        </li>
      ))}
    </ul>
  )
}

export const L = ({ zu, children }: { zu: string; children: ReactNode }) => <Link href={zu} prefetch={false}>{children}</Link>
export const inTagen = (n: number) => (n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`)
