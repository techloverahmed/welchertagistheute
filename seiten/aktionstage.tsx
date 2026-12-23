import { Aktionen, Antwort, Fragen, L, Tabelle } from '../components/ui'
import { MONATE, gleich, iso, jahr, lang, monat, plus, voll, wochentag } from '../lib/datum'
import { ANZAHL, QUELLEN, aktionstageAm, monatsliste, offiziell } from '../lib/aktionstage'
import type { Seite } from '../lib/typen'

export const hub: Seite = {
  pfad: '/aktionstage/', kurz: 'Aktionstage', live: '2026-12-23',
  titel: (c) => `Heute ist Tag des …: Liste der Aktionstage ${jahr(plus(c.heute, 14))}`,
  beschreibung: (c) => `Welcher Aktionstag ist heute, am ${lang(c.heute)}? Dazu die nächsten 14 Tage und die Welttage der Vereinten Nationen nach Monaten, jeweils mit Quelle.`,
  h1: () => 'Aktionstage und Welttage',
  inhalt: ({ heute: d }) => {
    const liste = aktionstageAm(d), j = jahr(plus(d, 14))
    return <>
      <Antwort d={d}>
        <p className="gross">{liste.length ? <>Heute ist <strong>{liste.map((a) => a.name).join(' und ')}</strong>.</> : 'Für heute steht kein geprüfter Aktionstag in unserer Liste.'}</p>
        <p>Heute ist {voll(d)}. Unsere Liste umfasst {ANZAHL} Tage. Bei jedem steht, wer ihn nennt und ob er von den Vereinten Nationen getragen wird.</p>
      </Antwort>
      <section><h2>Was wird heute gefeiert?</h2><Aktionen liste={liste} /></section>
      <section>
        <h2>Die nächsten 14 Tage</h2>
        <Tabelle kopf={['Datum', 'Aktionstage']} zeilen={Array.from({ length: 14 }, (_, i) => plus(d, i + 1)).map((t) => [voll(t), aktionstageAm(t).map((a) => a.name).join(', ') || 'Noch kein geprüfter Eintrag'])} />
        <p>Den kompletten ersten Monat des Jahres zeigt die Seite <L zu="/aktionstage/januar/">Aktionstage im Januar</L>.</p>
      </section>
      <section>
        <h2>Welttage der Vereinten Nationen {j}</h2>
        <p>Diese Tage haben die UN oder eine ihrer Organisationen ausgerufen, zum Beispiel UNESCO oder WHO. Wähle einen Monat.</p>
        {MONATE.map((m, i) => <details key={m} open={i === d.getUTCMonth()}><summary>{m}</summary><ul>{monatsliste(j, i + 1).flatMap(({ datum: t, eintraege }) => eintraege.filter(offiziell).map((a) => <li key={iso(t) + a.name}>{t.getUTCDate()}. {m}: {a.name}</li>))}</ul></details>)}
        <p className="klein-text">Quelle: <a href={QUELLEN.un.url} rel="noopener">Liste der Internationalen Tage der Vereinten Nationen</a>, deutsche Namen teils von uns übersetzt.</p>
      </section>
      <section>
        <h2>Welttag, Gedenktag, Aktionstag: was ist der Unterschied?</h2>
        <Tabelle kopf={['Begriff', 'Bedeutung', 'Beispiel']} zeilen={[
          ['Internationaler Tag oder Welttag', 'Meist von den UN oder einer ihrer Organisationen beschlossen', 'Weltwassertag am 22. März'],
          ['Gedenktag', 'Erinnert an ein Ereignis oder an Opfer', 'Holocaust-Gedenktag am 27. Januar'],
          ['Aktionstag', 'Von Verbänden, Firmen oder Privatleuten gestartet', 'Tag der Jogginghose am 21. Januar'],
          ['Gesetzlicher Feiertag', 'Arbeitsfrei, im Gesetz festgelegt', 'Neujahr am 1. Januar'],
        ]} />
      </section>
      <Fragen liste={[
        ['Hat jeder Tag einen Aktionstag?', 'Im Internet findet man für fast jeden Tag etwas. Viele dieser Tage haben aber keine nachprüfbare Quelle. Wir nehmen einen Tag nur auf, wenn wir eine nennen können.'],
        ['Wer darf einen Aktionstag ausrufen?', 'Jeder. Eine offizielle Stelle für kuriose Tage gibt es nicht. Internationale Tage der UN beschließt dagegen die Generalversammlung oder eine Sonderorganisation.'],
        ['Hat man an einem Aktionstag frei?', 'Nein. Frei ist nur an gesetzlichen Feiertagen.'],
      ]} />
    </>
  },
}

export const januar: Seite = {
  pfad: '/aktionstage/januar/', kurz: 'Aktionstage im Januar', hub: '/aktionstage/', live: '2026-12-23',
  titel: (c) => `Aktionstage im Januar ${jahr(plus(c.heute, 300)) }: Liste mit Quellen`,
  beschreibung: () => 'Alle Aktionstage im Januar von Welt-Braille-Tag bis Gegenteiltag: mit Datum, Herkunft und Quelle für jeden Eintrag.',
  h1: () => 'Aktionstage im Januar',
  inhalt: ({ heute }) => {
    const j = jahr(plus(heute, 300)), tage = monatsliste(j, 1)
    const alle = tage.flatMap((t) => t.eintraege)
    return <>
      <p className="einleitung">Im Januar {j} stehen {alle.length} Aktionstage in unserer Liste, {alle.filter(offiziell).length} davon tragen die Vereinten Nationen. Am bekanntesten sind der Welt-Braille-Tag (4.), der Weltknuddeltag (21.), der Gegenteiltag (25.) und der Holocaust-Gedenktag (27.).</p>
      <section>
        <h2>Welttage und Gedenktage der Vereinten Nationen</h2>
        <Tabelle kopf={['Datum', 'Wochentag', 'Tag']} zeilen={tage.flatMap(({ datum: t, eintraege }) => eintraege.filter(offiziell).map((a) => [`${t.getUTCDate()}. ${monat(t)}`, wochentag(t), a.name]))} />
      </section>
      <section>
        <h2>Alle Aktionstage im Januar Tag für Tag</h2>
        {tage.filter((t) => t.eintraege.length).map(({ datum: t, eintraege }) => (
          <div key={iso(t)} className={`tag-zeile${gleich(t, heute) ? ' jetzt' : ''}`} id={`tag-${t.getUTCDate()}`}>
            <h3>{t.getUTCDate()}. Januar <span>{wochentag(t)}</span></h3>
            <Aktionen liste={eintraege} />
          </div>
        ))}
      </section>
      <Fragen liste={[
        ['Wann ist Gegenteiltag?', 'Am 25. Januar. Das Datum steht in vielen Kalendern, einen offiziellen Beschluss oder bekannten Erfinder gibt es nicht.'],
        ['Warum ist der 27. Januar ein Gedenktag?', 'Am 27. Januar 1945 befreite die Rote Armee das Konzentrationslager Auschwitz. In Deutschland ist der Tag seit 1996 dem Gedenken an die Opfer des Nationalsozialismus gewidmet. Arbeitsfrei ist er nicht.'],
        ['Welcher Feiertag ist im Januar?', <>Neujahr am 1. Januar gilt bundesweit. Heilige Drei Könige am 6. Januar ist nur in Baden-Württemberg, Bayern und Sachsen-Anhalt frei. Mehr dazu unter <L zu="/feiertage/">Feiertage in Deutschland</L>.</>],
      ]} />
      <p>Den Aktionstag von heute findest du in der <L zu="/aktionstage/">Übersicht der Aktionstage</L>.</p>
    </>
  },
}
