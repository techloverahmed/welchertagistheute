import { Aktionen, Antwort, Blatt, Fragen, L, Tabelle, Zeit, inTagen } from '../components/ui'
import { MONATE, datum, differenz, istSchaltjahr, iso, jahr, kalenderwoche, kurz, lang, mondphase, plus, tagDesJahres, tageImJahr, voll, wochentag, zwei } from '../lib/datum'
import { bundesweit, feiertageAm, festtageAm, kommende, wo } from '../lib/feiertage'
import { aktionstageAm } from '../lib/aktionstage'
import type { Seite } from '../lib/typen'

const feiertagSatz = (d: Date, wann: string) => {
  const f = feiertageAm(d)
  if (!f.length) return `${wann} ist in keinem Bundesland ein gesetzlicher Feiertag.`
  return f.map((x) => `${wann} ist ${x.name}, gesetzlicher Feiertag: ${wo(x)}.`).join(' ')
}
const naechster = (d: Date) => kommende(d).find(bundesweit)!

export const start: Seite = {
  pfad: '/', kurz: 'Startseite', live: '2026-12-23',
  titel: (c) => `Welcher Tag ist heute? ${voll(c.heute)}`,
  beschreibung: (c) => `Heute ist ${voll(c.heute)}: Kalenderwoche ${kalenderwoche(c.heute).woche}, Tag ${tagDesJahres(c.heute)} des Jahres. Mit Feiertagen und Aktionstagen von heute.`,
  h1: () => 'Welcher Tag ist heute?',
  inhalt: ({ heute: d }) => {
    const n = naechster(d)
    const morgen = plus(d, 1)
    const fest = festtageAm(d)
    return <>
      <Antwort d={d} daten={[
        ['Kalenderwoche', kalenderwoche(d).woche],
        ['Tag des Jahres', `${tagDesJahres(d)} von ${tageImJahr(jahr(d))}`],
        ['Feiertag', feiertageAm(d).map((f) => f.name).join(', ') || 'nein'],
        ['Mond', mondphase(d)],
      ]}>
        <p className="gross">Heute ist <Zeit d={d}><strong>{wochentag(d)}, der {lang(d)}</strong></Zeit>.</p>
        <p>Es ist der {tagDesJahres(d)}. Tag des Jahres in Kalenderwoche {kalenderwoche(d).woche}. {feiertagSatz(d, 'Heute')}</p>
      </Antwort>
      <section>
        <h2>Was ist heute für ein besonderer Tag?</h2>
        {fest.length > 0 && <p>Heute ist {fest.join(' und ')}.</p>}
        <Aktionen liste={aktionstageAm(d)} />
        <p><L zu="/aktionstage/">Alle Aktionstage im Überblick</L></p>
      </section>
      <section>
        <h2>Morgen und nächster Feiertag</h2>
        <p>Morgen ist {wochentag(morgen)}, der {lang(morgen)}. {feiertagSatz(morgen, 'Morgen')} <L zu="/morgen/">Mehr zum morgigen Tag</L>{iso(d) >= gesternSeite.live && <> oder zurück: <L zu="/gestern/">Was war gestern?</L></>}</p>
        <p>Der nächste bundesweite Feiertag nach heute ist {n.name} am {voll(n.datum)}, also {inTagen(differenz(d, n.datum))}. <L zu="/feiertage/heute/">Ist heute irgendwo Feiertag?</L></p>
      </section>
      <section>
        <h2>Diese Woche</h2>
        <Woche d={d} />
      </section>
      <section>
        <h2>Direkt zum passenden Werkzeug</h2>
        <ul className="wege">
          <li><L zu="/datum-heute/">Datum heute</L><span>Zum Kopieren in allen Schreibweisen</span></li>
          <li><L zu="/tag-des-jahres/">Tag des Jahres</L><span>Der wievielte Tag ist heute?</span></li>
          <li><L zu="/datumsrechner/">Datumsrechner</L><span>Welcher Tag ist in 100 Tagen?</span></li>
          <li><L zu="/feiertage/">Feiertage in Deutschland</L><span>Alle Termine nach Bundesland</span></li>
          <li><L zu="/tageszaehler/">Tageszähler</L><span>Der wievielte Tag im Dschungelcamp?</span></li>
        </ul>
      </section>
      <Fragen liste={[
        ['Welchen Wochentag haben wir heute?', `Heute ist ${wochentag(d)}. Die Angabe gilt für die Zeitzone Berlin, also für Deutschland, Österreich und die Schweiz.`],
        ['Welche Kalenderwoche ist heute?', `Heute ist Kalenderwoche ${kalenderwoche(d).woche} im Jahr ${kalenderwoche(d).jahr}. Gezählt wird nach ISO 8601: Die Woche beginnt am Montag.`],
        ['Wann springt das Datum um?', 'Um Mitternacht deutscher Zeit. Die Seite berechnet den Tag bei jedem Aufruf neu.'],
        ['Ist ein Aktionstag dasselbe wie ein Feiertag?', 'Nein. An einem gesetzlichen Feiertag ist in der Regel arbeitsfrei. Ein Aktionstag macht nur auf ein Thema aufmerksam.'],
      ]} />
    </>
  },
}

function Woche({ d }: { d: Date }) {
  const montag = plus(d, -((d.getUTCDay() + 6) % 7))
  return <ol className="woche">{Array.from({ length: 7 }, (_, i) => plus(montag, i)).map((t) => {
    const frei = t.getUTCDay() === 0 || feiertageAm(t).some(bundesweit)
    const name = feiertageAm(t)[0]?.name ?? festtageAm(t)[0]
    return <li key={iso(t)} className={`${frei ? 'rot ' : ''}${iso(t) === iso(d) ? 'jetzt' : ''}`} aria-current={iso(t) === iso(d) ? 'date' : undefined}>
      <span>{wochentag(t)}</span><b>{t.getUTCDate()}.{t.getUTCMonth() + 1}.</b><small>{name}</small>
    </li>
  })}</ol>
}

export const datumHeute: Seite = {
  pfad: '/datum-heute/', kurz: 'Datum heute', live: '2026-12-23',
  titel: (c) => `Datum heute: ${kurz(c.heute)}, ${wochentag(c.heute)}, KW ${kalenderwoche(c.heute).woche}`,
  beschreibung: (c) => `Das heutige Datum ist der ${lang(c.heute)}. Zum Kopieren in deutscher, internationaler und englischer Schreibweise, dazu Formeln für Excel und Word.`,
  h1: () => 'Welches Datum haben wir heute?',
  inhalt: ({ heute: d }) => {
    const en = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(d)
    const gb = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(d)
    const fr = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeZone: 'UTC' }).format(d)
    const formate: [string, string, string][] = [
      ['Kurz', kurz(d), 'Formulare, Rechnungen'],
      ['Ausgeschrieben', lang(d), 'Briefe, Bewerbungen'],
      ['Mit Wochentag', voll(d), 'Einladungen'],
      ['ISO 8601', iso(d), 'Dateinamen, Datenbanken'],
      ['Zweistelliges Jahr', `${zwei(d.getUTCDate())}.${zwei(d.getUTCMonth() + 1)}.${String(jahr(d)).slice(2)}`, 'Notizen'],
      ['Englisch (USA)', en, 'Texte für die USA'],
      ['Englisch (UK)', gb, 'Texte für Großbritannien'],
      ['Französisch', fr, 'Texte auf Französisch'],
    ]
    return <>
      <Antwort d={d}>
        <p className="gross">Heute ist der <Zeit d={d}><strong>{kurz(d)}</strong></Zeit>.</p>
        <p>Ausgeschrieben: {voll(d)}. Wir sind in Kalenderwoche {kalenderwoche(d).woche}, und es ist der <L zu="/tag-des-jahres/">{tagDesJahres(d)}. Tag des Jahres</L>.</p>
      </Antwort>
      <section>
        <h2>Heutiges Datum zum Kopieren</h2>
        <Tabelle kopf={['Schreibweise', 'Datum', 'Wofür']} zeilen={formate.map(([n, w, z]) => [n, <span key="w" className="kopie"><code>{w}</code><button type="button" data-kopie={w}>Kopieren</button></span>, z])} />
      </section>
      <section>
        <h2>Datum richtig schreiben</h2>
        <p>Im Deutschen steht der Tag vor dem Monat und der Monat vor dem Jahr. Nach Tag und Monat folgt ein Punkt. In Briefen ist die ausgeschriebene Form am klarsten: <em>{lang(d)}</em>.</p>
        <p>Für Dateinamen eignet sich {iso(d)} am besten. In dieser Form sortiert der Computer automatisch nach Zeit. Vorsicht bei US-Texten: Dort steht der Monat zuerst, {zwei(d.getUTCMonth() + 1)}/{zwei(d.getUTCDate())}/{jahr(d)} ist also der heutige Tag.</p>
      </section>
      <section>
        <h2>Das aktuelle Datum in Excel, Google Tabellen und Word</h2>
        <Tabelle kopf={['Programm', 'Eingabe', 'Ergebnis']} zeilen={[
          ['Excel (deutsch)', <code key="1">=HEUTE()</code>, 'Aktualisiert sich täglich'],
          ['Google Tabellen', <code key="2">=TODAY()</code>, 'Aktualisiert sich täglich'],
          ['Excel (Windows)', <kbd key="3">Strg + .</kbd>, 'Fester Wert, ändert sich nicht'],
          ['Word (Windows)', <kbd key="4">Alt + Umschalt + D</kbd>, 'Datumsfeld im Text'],
        ]} />
        <p>Du willst mit dem Datum weiterrechnen? Der <L zu="/datumsrechner/">Datumsrechner</L> zählt Tage dazu oder zieht sie ab.</p>
      </section>
      <Fragen liste={[
        ['Was ist heute für ein Datum?', `Heute ist der ${lang(d)}, ein ${wochentag(d)}.`],
        ['Welches Datum ist morgen?', `Morgen ist der ${lang(plus(d, 1))}, ein ${wochentag(plus(d, 1))}.`],
        ['Welches Datum war gestern?', `Gestern war der ${lang(plus(d, -1))}, ein ${wochentag(plus(d, -1))}.`],
      ]} />
    </>
  },
}

export const tagDesJahresSeite: Seite = {
  pfad: '/tag-des-jahres/', kurz: 'Tag des Jahres', live: '2026-12-23',
  titel: (c) => `Der wievielte Tag des Jahres ist heute? Tag ${tagDesJahres(c.heute)} von ${tageImJahr(jahr(c.heute))}`,
  beschreibung: (c) => `Heute ist der ${tagDesJahres(c.heute)}. Tag des Jahres ${jahr(c.heute)}. Es bleiben ${tageImJahr(jahr(c.heute)) - tagDesJahres(c.heute)} Tage. Mit Tabelle für alle Tage und Umrechner.`,
  h1: () => 'Der wievielte Tag des Jahres ist heute?',
  inhalt: ({ heute: d, q }) => {
    const j = jahr(d), n = tagDesJahres(d), max = tageImJahr(j)
    const gefragt = /^\d{1,3}$/.test(q.tag ?? '') ? Number(q.tag) : null
    const ok = gefragt !== null && gefragt >= 1 && gefragt <= max
    return <>
      <Antwort d={d} daten={[['Vergangen', `${n - 1} Tage`], ['Verbleibend', `${max - n} Tage`], ['Vom Jahr geschafft', `${Math.floor((n / max) * 100)} %`]]}>
        <p className="gross">Heute ist der <strong>{n}. Tag</strong> des Jahres {j}.</p>
        <p>Das Jahr {j} hat {max} Tage und ist {istSchaltjahr(j) ? 'ein' : 'kein'} Schaltjahr. {n === max ? 'Heute ist der letzte Tag des Jahres.' : `Nach heute bleiben noch ${max - n} ${max - n === 1 ? 'Tag' : 'Tage'} bis zum Jahreswechsel.`}</p>
      </Antwort>
      <section id="rechner">
        <h2>Welches Datum gehört zu welchem Tag?</h2>
        <form className="rechner" action="/tag-des-jahres/#rechner">
          <label>Tag im Jahr {j}<input type="number" name="tag" min={1} max={max} defaultValue={gefragt ?? 100} required /></label>
          <button>Datum anzeigen</button>
        </form>
        {gefragt !== null && <p className="ergebnis" role="status">{ok ? <>Tag {gefragt} im Jahr {j} ist <strong>{voll(plus(datum(j, 1, 1), gefragt - 1))}</strong>.</> : <>Bitte gib eine Zahl von 1 bis {max} ein.</>}</p>}
      </section>
      <section>
        <h2>Alle Tage des Jahres {j} mit Nummer</h2>
        <p>Suche links den Tag und oben den Monat. Der heutige Tag ist markiert.</p>
        <div className="tabelle jahr" tabIndex={0} role="region" aria-label={`Tageszahlen ${j}`}>
          <table>
            <thead><tr><th scope="col">Tag</th>{MONATE.map((m) => <th scope="col" key={m}><abbr title={m}>{m.slice(0, 3)}</abbr></th>)}</tr></thead>
            <tbody>{Array.from({ length: 31 }, (_, t) => <tr key={t}><th scope="row">{t + 1}.</th>{MONATE.map((_, m) => {
              const x = datum(j, m + 1, t + 1)
              const gibtEs = x.getUTCMonth() === m
              return <td key={m} className={gibtEs && iso(x) === iso(d) ? 'jetzt' : undefined}>{gibtEs ? tagDesJahres(x) : ''}</td>
            })}</tr>)}</tbody>
          </table>
        </div>
      </section>
      <section>
        <h2>So wird die Tageszahl berechnet</h2>
        <p>Man addiert die Tage aller vergangenen Monate und dann den heutigen Tag. Für den 1. März heißt das: 31 Tage im Januar plus 28 im Februar plus 1, also Tag 60. Im Schaltjahr ist der 1. März der 61. Tag.</p>
        <p>In Excel liefert die Formel <code>=HEUTE()-DATUM(JAHR(HEUTE());1;0)</code> die aktuelle Tageszahl. Formatiere die Zelle dafür als Zahl.</p>
        <p>Für den Abstand zwischen zwei beliebigen Tagen gibt es den <L zu="/datumsrechner/">Datumsrechner</L>.</p>
      </section>
      <Fragen liste={[
        ['Wie viele Tage hat das Jahr noch?', `Nach dem heutigen Tag sind es noch ${max - n}.`],
        ['Welcher Tag ist die Mitte des Jahres?', 'In einem normalen Jahr ist es Tag 183, der 2. Juli. Davor und danach liegen je 182 Tage.'],
        ['Wann ist das nächste Schaltjahr?', `${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => j + 1 + k).find(istSchaltjahr)}. Dann hat der Februar 29 Tage.`],
      ]} />
    </>
  },
}

export const morgenSeite: Seite = {
  pfad: '/morgen/', kurz: 'Was ist morgen?', live: '2026-12-23',
  titel: (c) => `Was ist morgen für ein Tag? ${voll(plus(c.heute, 1))}`,
  beschreibung: (c) => `Morgen ist ${voll(plus(c.heute, 1))}. Hier steht, ob morgen Feiertag ist und welche Aktionstage anstehen.`,
  h1: () => 'Was ist morgen für ein Tag?',
  inhalt: ({ heute }) => {
    const d = plus(heute, 1), fest = festtageAm(d), f = feiertageAm(d)
    return <>
      <Antwort d={d}>
        <p className="gross">Morgen ist <Zeit d={d}><strong>{wochentag(d)}, der {lang(d)}</strong></Zeit>.</p>
        <p>{fest.length > 0 && `Morgen ist ${fest.join(' und ')}. `}{feiertagSatz(d, 'Morgen')} Es ist der {tagDesJahres(d)}. Tag des Jahres in Kalenderwoche {kalenderwoche(d).woche}.</p>
      </Antwort>
      <section>
        <h2>Haben die Geschäfte morgen auf?</h2>
        <p>{d.getUTCDay() === 0 ? 'Morgen ist Sonntag. Die meisten Geschäfte bleiben geschlossen, Ausnahmen gibt es etwa in Bahnhöfen und an verkaufsoffenen Sonntagen.'
          : f.some(bundesweit) ? 'Morgen ist bundesweit Feiertag. Die meisten Geschäfte bleiben geschlossen.'
          : f.length ? `In diesen Ländern ist morgen Feiertag, dort bleiben die meisten Geschäfte zu: ${wo(f[0])}. In den übrigen Ländern ist ein normaler Werktag.`
          : fest.includes('Heiligabend') || fest.includes('Silvester') ? 'Morgen ist kein gesetzlicher Feiertag. Viele Geschäfte öffnen, schließen aber früher als sonst, oft schon am Mittag oder frühen Nachmittag. Prüfe die Zeiten vor Ort.'
          : 'Ja, morgen ist ein normaler Werktag mit den üblichen Öffnungszeiten.'}</p>
      </section>
      <section>
        <h2>Welche Aktionstage sind morgen?</h2>
        <Aktionen liste={aktionstageAm(d)} />
      </section>
      <section>
        <h2>Und danach?</h2>
        <Tabelle kopf={['Wann', 'Datum', 'Was ist los?']} zeilen={[2, 3, 4, 5, 6, 7].map((n) => { const t = plus(heute, n); return [n === 2 ? 'Übermorgen' : `In ${n} Tagen`, voll(t), feiertageAm(t)[0]?.name ?? festtageAm(t)[0] ?? aktionstageAm(t)[0]?.name ?? ''] })} />
        <p>Weiter in die Zukunft rechnet der <L zu="/datumsrechner/">Datumsrechner</L>. Alle freien Tage stehen unter <L zu="/feiertage/">Feiertage in Deutschland</L>.</p>
      </section>
      <div className="paar"><div><h2>Heute</h2><Blatt d={heute} klein /></div><div><h2>Übermorgen</h2><Blatt d={plus(heute, 2)} klein /></div></div>
    </>
  },
}

export const gesternSeite: Seite = {
  pfad: '/gestern/', kurz: 'Was war gestern?', live: '2027-01-02',
  titel: (c) => `Was war gestern für ein Tag? ${voll(plus(c.heute, -1))}`,
  beschreibung: (c) => { const d = plus(c.heute, -1); return `Gestern war ${voll(d)}, Kalenderwoche ${kalenderwoche(d).woche}. Dazu Feiertage und Aktionstage von gestern und ein Rückblick auf die letzten sieben Tage.` },
  h1: () => 'Was war gestern für ein Tag?',
  inhalt: ({ heute }) => {
    const d = plus(heute, -1), f = feiertageAm(d), fest = festtageAm(d).filter((n) => !f.some((x) => x.name === n)), kw = kalenderwoche(d)
    const vorjahr = datum(jahr(d) - 1, d.getUTCMonth() + 1, Math.min(d.getUTCDate(), d.getUTCMonth() === 1 ? 28 : 31))
    return <>
      <Antwort d={d} daten={[['Datum', kurz(d)], ['Kalenderwoche', kw.woche], ['Tag des Jahres', `${tagDesJahres(d)} von ${tageImJahr(jahr(d))}`]]}>
        <p className="gross">Gestern war <Zeit d={d}><strong>{wochentag(d)}, der {lang(d)}</strong></Zeit>.</p>
        <p>{fest.length > 0 && `Gestern war ${fest.join(' und ')}. `}{f.length ? f.map((x) => `Gestern war ${x.name}, gesetzlicher Feiertag: ${wo(x)}.`).join(' ') : 'In keinem Bundesland war gestern ein gesetzlicher Feiertag.'}</p>
      </Antwort>
      <section>
        <h2>Welche Aktionstage waren gestern?</h2>
        <Aktionen liste={aktionstageAm(d)} />
        <p>Was heute ansteht, zeigt die <L zu="/aktionstage/">Liste der Aktionstage</L>.</p>
      </section>
      <section>
        <h2>Die letzten sieben Tage</h2>
        <Tabelle titel="Die letzten sieben Tage" kopf={['Wann', 'Tag']} zeilen={[1, 2, 3, 4, 5, 6, 7].map((n) => {
          const t = plus(heute, -n), name = feiertageAm(t)[0]?.name ?? festtageAm(t)[0] ?? aktionstageAm(t)[0]?.name
          return [n === 1 ? 'Gestern' : n === 2 ? 'Vorgestern' : n === 7 ? 'Vor einer Woche' : `Vor ${n} Tagen`, <>{voll(t)}{name && <small>{name}</small>}</>]
        })} />
        <p>Für ein Datum, das weiter zurückliegt, nimmst du den <L zu="/datumsrechner/">Datumsrechner</L>.</p>
      </section>
      <section>
        <h2>Gestern vor einem Jahr</h2>
        <p>Der {lang(vorjahr)} war ein {wochentag(vorjahr)}. Dasselbe Datum rückt von Jahr zu Jahr um einen Wochentag weiter, denn 365 Tage sind 52 Wochen und ein Tag. Liegt ein 29. Februar dazwischen, sind es zwei Wochentage.</p>
      </section>
      <Fragen liste={[
        ['Welches Datum war gestern?', `Gestern war der ${kurz(d)}, in der internationalen Schreibweise ${iso(d)}.`],
        ['Welcher Tag war vorgestern?', `Vorgestern war ${voll(plus(heute, -2))}.`],
        ['Welcher Tag ist drei Tage nach gestern?', `Das ist übermorgen, also ${voll(plus(heute, 2))}. Ein Tag nach gestern ist heute, zwei Tage danach ist morgen.`],
      ]} />
      <p>Zurück zu heute: <L zu="/">Welcher Tag ist heute?</L> Oder einen Schritt weiter: <L zu="/morgen/">Was ist morgen für ein Tag?</L></p>
    </>
  },
}
