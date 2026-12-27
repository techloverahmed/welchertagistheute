import { Aktionen, Antwort, Fragen, L, Tabelle } from '../components/ui'
import { MONATE, datum, differenz, gleich, iso, istSchaltjahr, jahr, lang, monat, plus, voll, wochentag } from '../lib/datum'
import { festtage } from '../lib/feiertage'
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
        <p>Den kompletten ersten Monat des Jahres zeigt die Seite <L zu="/aktionstage/januar/">Aktionstage im Januar</L>.{iso(d) >= februar.live && <> Danach geht es weiter mit den <L zu="/aktionstage/februar/">Aktionstagen im Februar</L>.</>}{iso(d) >= gegenteiltag.live && <> Mehr über einen besonders bekannten Tag liest du unter <L zu="/aktionstage/gegenteiltag/">Wann ist Gegenteiltag?</L></>}</p>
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
        ['Wann ist Gegenteiltag?', <>Am 25. Januar. Das Datum steht in vielen Kalendern, einen offiziellen Beschluss oder bekannten Erfinder gibt es nicht.{iso(heute) >= gegenteiltag.live && <> Mehr dazu: <L zu="/aktionstage/gegenteiltag/">Gegenteiltag</L>.</>}</>],
        ['Warum ist der 27. Januar ein Gedenktag?', 'Am 27. Januar 1945 befreite die Rote Armee das Konzentrationslager Auschwitz. In Deutschland ist der Tag seit 1996 dem Gedenken an die Opfer des Nationalsozialismus gewidmet. Arbeitsfrei ist er nicht.'],
        ['Welcher Feiertag ist im Januar?', <>Neujahr am 1. Januar gilt bundesweit. Heilige Drei Könige am 6. Januar ist nur in Baden-Württemberg, Bayern und Sachsen-Anhalt frei. Mehr dazu unter <L zu="/feiertage/">Feiertage in Deutschland</L>.</>],
      ]} />
      <p>Den Aktionstag von heute findest du in der <L zu="/aktionstage/">Übersicht der Aktionstage</L>.</p>
    </>
  },
}

const gegenteilAb = (d: Date) => { const t = datum(jahr(d), 1, 25); return t >= d ? t : datum(jahr(d) + 1, 1, 25) }

export const gegenteiltag: Seite = {
  pfad: '/aktionstage/gegenteiltag/', kurz: 'Gegenteiltag', hub: '/aktionstage/', live: '2026-12-27',
  titel: (c) => `Gegenteiltag ${jahr(gegenteilAb(c.heute))}: Datum und Herkunft`,
  beschreibung: (c) => { const t = gegenteilAb(c.heute); return `Der Gegenteiltag ist am 25. Januar, ${jahr(t)} ist das ein ${wochentag(t)}. Was dahintersteckt, was über die Herkunft bekannt ist und Ideen zum Mitmachen.` },
  h1: () => 'Wann ist Gegenteiltag?',
  inhalt: ({ heute: d }) => {
    const t = gegenteilAb(d), rest = differenz(d, t), j = jahr(t)
    return <>
      <Antwort d={t}>
        <p className="gross">{rest === 0 ? <><strong>Heute ist Gegenteiltag.</strong> Oder eben nicht.</> : <>Der Gegenteiltag ist am <strong>25. Januar</strong>.</>}</p>
        <p>{j} fällt er auf einen {wochentag(t)}{rest === 0 ? '.' : rest === 1 ? '. Das ist morgen.' : `. Bis dahin sind es noch ${rest} Tage.`} Das Datum ist jedes Jahr gleich.</p>
      </Antwort>
      <section>
        <h2>Was ist der Gegenteiltag?</h2>
        <p>Am Gegenteiltag sagst du das Gegenteil von dem, was du meinst, oder machst Dinge anders herum als sonst. Aus „ja“ wird „nein“, aus „links“ wird „rechts“. Der Tag kommt aus dem englischen Sprachraum und heißt dort Opposite Day.</p>
        <p>Ein Feiertag ist er nicht, weder in Deutschland noch anderswo. Er ist ein Spaß, vor allem für Kinder.</p>
      </section>
      <section>
        <h2>Woher kommt der Gegenteiltag?</h2>
        <p>Das ist nicht geklärt. Vermutet wird ein altes Spiel vom Schulhof, bei dem Kinder absichtlich falsch herum antworten. Wer den Tag erfunden und auf den 25. Januar gelegt hat, ist nicht belegt.</p>
        <p>Auch das Datum ist nur eine Gewohnheit. Die meisten Kalender nennen den 25. Januar. Vereinzelt findet man den 7. Januar oder sogar den 25. jedes Monats. Beim Spiel unter Kindern gilt der Gegenteiltag einfach dann, wenn ihn jemand ausruft.</p>
        <p className="klein-text">Quellen: <a href="https://www.history.co.uk/articles/when-is-opposite-day-and-what-is-it" rel="noopener">Sky History</a>, <a href={QUELLEN.td.url} rel="noopener">timeanddate.com</a> und <a href="https://en.wikipedia.org/wiki/Opposite_Day" rel="noopener">Wikipedia (englisch)</a>.</p>
      </section>
      <section>
        <h2>Warum kann man den Gegenteiltag nicht ausrufen?</h2>
        <p>Der Satz „Heute ist Gegenteiltag“ führt in eine Falle. Gilt der Gegenteiltag schon, bedeutet der Satz das Gegenteil, also: Heute ist kein Gegenteiltag. Gilt er noch nicht, ist der Satz falsch.</p>
        <p>„Heute ist kein Gegenteiltag“ hilft auch nicht weiter. Am Gegenteiltag hieße das, dass er stattfindet. An jedem anderen Tag stimmt der Satz einfach so. Wer ihn hört, kann also nie sicher sein.</p>
      </section>
      <section>
        <h2>Der Gegenteiltag bei SpongeBob</h2>
        <p>Viele kennen den Tag aus der ersten Staffel von SpongeBob Schwammkopf. Thaddäus will sein Haus verkaufen und braucht dafür ruhige Nachbarn. Also erfindet er einen Gegenteiltag, damit SpongeBob sich einmal still und langweilig benimmt. SpongeBob nimmt die Sache zu ernst und spielt am Ende selbst Thaddäus. In den USA lief die Folge zuerst am 11. September 1999.</p>
        <p className="klein-text">Quelle: <a href="https://thetvdb.com/series/spongebob-squarepants/episodes/179451" rel="noopener">TheTVDB</a>.</p>
      </section>
      <section>
        <h2>Ideen für den Gegenteiltag</h2>
        <ul>
          <li><strong>Beim Essen:</strong> Abends gibt es Müsli, morgens Nudeln.</li>
          <li><strong>In der Familie:</strong> Die Kinder stellen für eine Stunde die Regeln auf, die Eltern müssen fragen.</li>
          <li><strong>In Kita und Schule:</strong> Gegensatzpaare raten. Einer sagt „laut“, die anderen antworten „leise“.</li>
          <li><strong>Beim Anziehen:</strong> Pullover auf links oder zwei verschiedene Socken.</li>
          <li><strong>Mit Freunden:</strong> Zehn Minuten nur das Gegenteil sagen. Wer sich verspricht, scheidet aus.</li>
        </ul>
        <p>Sag vorher Bescheid, dass du mitspielst. Bei Terminen, im Straßenverkehr und bei wichtigen Absprachen lässt du den Spaß besser weg.</p>
      </section>
      <section>
        <h2>Auf welchen Wochentag fällt der Gegenteiltag?</h2>
        <Tabelle kopf={['Jahr', 'Datum', 'Wochentag']} zeilen={[0, 1, 2, 3, 4].map((n) => [j + n, '25. Januar', wochentag(datum(j + n, 1, 25))])} />
        <p>Was sonst noch in diesem Monat ansteht, zeigt die Liste der <L zu="/aktionstage/januar/">Aktionstage im Januar</L>.</p>
      </section>
      <Fragen liste={[
        ['Ist heute Gegenteiltag?', rest === 0 ? 'Ja, heute ist der 25. Januar.' : `Nein. Der nächste Gegenteiltag ist am ${voll(t)}.`],
        ['Ist der Gegenteiltag ein offizieller Tag?', 'Nein. Kein Staat und keine Organisation hat ihn beschlossen. Er steht nur in Kalendern für kuriose Tage.'],
        ['Wie heißt der Gegenteiltag auf Englisch?', 'Opposite Day, in den USA auch National Opposite Day.'],
      ]} />
    </>
  },
}

export const februar: Seite = {
  pfad: '/aktionstage/februar/', kurz: 'Aktionstage im Februar', hub: '/aktionstage/', live: '2026-12-28',
  titel: (c) => `Aktionstage im Februar ${jahr(plus(c.heute, 300))}: Liste nach Datum`,
  beschreibung: () => 'Alle Aktionstage im Februar von Murmeltiertag bis Pokémon-Tag: nach Datum sortiert, mit Herkunft und Quelle für jeden Eintrag.',
  h1: () => 'Aktionstage im Februar',
  inhalt: ({ heute }) => {
    const j = jahr(plus(heute, 300)), tage = monatsliste(j, 2), alle = tage.flatMap((t) => t.eintraege)
    const feste = festtage(j).filter(([, t]) => t.getUTCMonth() === 1).sort((a, b) => a[1].getTime() - b[1].getTime())
    const sid = tage.find((t) => t.eintraege.some((a) => a.name === 'Safer Internet Day'))!.datum
    const schalt = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => j + n).find(istSchaltjahr)
    return <>
      <p className="einleitung">Im Februar {j} stehen {alle.length} Aktionstage in unserer Liste, {alle.filter(offiziell).length} davon sind Tage der Vereinten Nationen. Bekannt sind vor allem der Murmeltiertag (2.), der Weltkrebstag (4.), der Welt-Nutella-Tag (5.) und der Tag des Notrufs 112 (11.).</p>
      <section>
        <h2>Welttage der Vereinten Nationen im Februar</h2>
        <Tabelle kopf={['Datum', 'Tag']} zeilen={tage.flatMap(({ datum: t, eintraege }) => eintraege.filter(offiziell).map((a) => [`${wochentag(t).slice(0, 2)},\u00a0${t.getUTCDate()}.\u00a02.`, a.name]))} />
      </section>
      <section>
        <h2>Valentinstag, Karneval und andere Festtage im Februar {j}</h2>
        <Tabelle titel="Festtage im Februar" kopf={['Datum', 'Festtag']} zeilen={feste.map(([n, t]) => [`${wochentag(t).slice(0, 2)},\u00a0${t.getUTCDate()}.\u00a02.`, n])} />
        <p>Arbeitsfrei ist keiner dieser Tage. Wie sich die Karnevalstermine berechnen, steht unter <L zu="/feiertage/karneval/">Wann ist Karneval?</L></p>
      </section>
      <section>
        <h2>Alle Aktionstage im Februar Tag für Tag</h2>
        {tage.filter((t) => t.eintraege.length).map(({ datum: t, eintraege }) => (
          <div key={iso(t)} className={`tag-zeile${gleich(t, heute) ? ' jetzt' : ''}`} id={`tag-${t.getUTCDate()}`}>
            <h3>{t.getUTCDate()}. Februar <span>{wochentag(t)}</span></h3>
            <Aktionen liste={eintraege} />
          </div>
        ))}
        <p className="klein-text">Weitere Quellen zur Herkunft: <a href="https://www.worldcancerday.org/our-story" rel="noopener">World Cancer Day</a>, <a href="https://www.payback.de/ratgeber/besser-leben/nutella-tag" rel="noopener">PAYBACK Ratgeber</a> (Nutella), <a href="https://en.wikipedia.org/wiki/European_112_Day" rel="noopener">Wikipedia</a> (Notruf 112), <a href="https://better-internet-for-kids.europa.eu/en/events/safer-internet-day-sid-2027" rel="noopener">Better Internet for Kids</a>, <a href="https://www.achse-online.de/fileadmin/user_upload/2026_Hintergrund_Rare_Disease_Day.pdf" rel="noopener">ACHSE</a> (Seltene Krankheiten) und <a href="https://press.pokemon.com/en/Celebrate-Pokemon-Day-on-February-27" rel="noopener">The Pokémon Company</a>.</p>
      </section>
      <Fragen liste={[
        ['Welcher Feiertag ist im Februar?', <>Keiner. Im Februar gibt es in Deutschland keinen gesetzlichen Feiertag. Der nächste nach Neujahr und Heilige Drei Könige steht in der <L zu="/feiertage/">Übersicht der Feiertage</L>.</>],
        [`Wann ist Safer Internet Day ${j}?`, `Am ${voll(sid)}.`],
        ['Wann ist Valentinstag?', `Immer am 14. Februar. ${j} ist das ein ${wochentag(datum(j, 2, 14))}.`],
        [`Hat der Februar ${j} 28 oder 29 Tage?`, istSchaltjahr(j) ? `29 Tage, denn ${j} ist ein Schaltjahr.` : `28 Tage. Den nächsten 29. Februar gibt es im Schaltjahr ${schalt}.`],
      ]} />
      <p>Den Monat davor findest du unter <L zu="/aktionstage/januar/">Aktionstage im Januar</L>, den Aktionstag von heute in der <L zu="/aktionstage/">Übersicht</L>.</p>
    </>
  },
}
