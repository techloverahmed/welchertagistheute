import { Antwort, Fragen, L, Tabelle, Zeit, inTagen } from '../components/ui'
import { datum, differenz, gleich, jahr, kurz, lang, plus, voll, wochentag } from '../lib/datum'
import { KUERZEL, LAENDER, bundesweit, feiertage, feiertageAT, feiertageAm, festtageAm, kommende, wo } from '../lib/feiertage'
import type { Seite } from '../lib/typen'

const QuelleFeiertage = () => <p className="klein-text">Abgeglichen mit den Übersichten des <a href="https://www.dgb.de/service/ratgeber/feiertage/" rel="noopener">DGB</a> und von <a href="https://www.kalenderpedia.de/feiertage/feiertage-2027.html" rel="noopener">Kalenderpedia</a>. Wie wir rechnen, steht unter <L zu="/methodik/">Quellen und Methodik</L>.</p>

export const hub: Seite = {
  pfad: '/feiertage/', kurz: 'Feiertage', live: '2026-12-23',
  titel: (c) => { const j = jahr(plus(c.heute, 14)); return `Feiertage in Deutschland ${j}: alle Termine` },
  beschreibung: () => 'Alle gesetzlichen Feiertage in Deutschland nach Bundesland, mit dem nächsten Feiertag und einer Übersicht, wo welcher Tag frei ist.',
  h1: () => 'Feiertage in Deutschland',
  inhalt: ({ heute }) => {
    const j = jahr(plus(heute, 14)), liste = feiertage(j), n = kommende(heute)[0]
    const anzahl = KUERZEL.map((l) => [l, liste.filter((f) => f.laender.includes(l)).length] as const).sort((a, b) => b[1] - a[1] || LAENDER[a[0]].localeCompare(LAENDER[b[0]], 'de'))
    return <>
      <Antwort d={n.datum}>
        <p className="gross">Der nächste Feiertag ist <strong>{n.name}</strong>, {inTagen(differenz(heute, n.datum))}.</p>
        <p>{n.name} fällt auf <Zeit d={n.datum} /> und gilt {bundesweit(n) ? 'in allen Bundesländern' : `in: ${wo(n)}`}. Ob heute schon frei ist, steht unter <L zu="/feiertage/heute/">Ist heute ein Feiertag?</L></p>
      </Antwort>
      <section>
        <h2>Bundesweite Feiertage {j}</h2>
        <p>Neun Feiertage gelten in allen 16 Bundesländern.</p>
        <Tabelle kopf={['Feiertag', 'Datum', 'Wochentag']} zeilen={liste.filter(bundesweit).map((f) => [f.name, kurz(f.datum), wochentag(f.datum)])} />
      </section>
      <section>
        <h2>Feiertage, die nur in einzelnen Ländern gelten</h2>
        <Tabelle kopf={['Feiertag', 'Datum', 'Bundesländer']} zeilen={liste.filter((f) => !bundesweit(f)).map((f) => [f.name, `${wochentag(f.datum).slice(0, 2)}, ${kurz(f.datum)}`, <>{wo(f)}{f.hinweis && <small>{f.hinweis}</small>}</>])} />
        <p>In Augsburg ist zusätzlich der 8. August frei. Das Hohe Friedensfest gilt nur im Stadtgebiet.</p>
        <p>Mit Brückentagen und Kalender-Download geht es weiter zu den <L zu="/feiertage/2027/">Feiertagen 2027</L>.</p>
      </section>
      <section>
        <h2>Wie viele Feiertage hat welches Bundesland?</h2>
        <Tabelle kopf={['Bundesland', 'Feiertage']} zeilen={anzahl.map(([l, z]) => [LAENDER[l], z])} />
        <p className="klein-text">Bayern ist einschließlich Mariä Himmelfahrt gezählt, das dort nur in überwiegend katholischen Gemeinden gilt. Brandenburg führt als einziges Land Ostersonntag und Pfingstsonntag im Feiertagsgesetz.</p>
      </section>
      <section>
        <h2>Warum gibt es nicht überall dieselben Feiertage?</h2>
        <p>Feiertage sind in Deutschland Ländersache. Nur der Tag der Deutschen Einheit am 3. Oktober ist durch Bundesrecht festgelegt. Alle anderen Tage stehen in den Feiertagsgesetzen der Länder. Vor allem kirchliche Feste gelten deshalb nur dort, wo die jeweilige Konfession historisch stark war.</p>
      </section>
      <Fragen liste={[
        ['Sind Heiligabend und Silvester Feiertage?', 'Nein. Der 24. und der 31. Dezember sind in keinem Bundesland gesetzliche Feiertage. Wer frei haben will, braucht Urlaub oder eine Regelung im Arbeits- oder Tarifvertrag.'],
        ['Wird ein Feiertag am Wochenende nachgeholt?', 'Nein. In Deutschland verfällt der freie Tag, wenn ein Feiertag auf einen Samstag oder Sonntag fällt.'],
        ['Zählt mein Wohnort oder mein Arbeitsort?', 'Entscheidend ist in der Regel der Arbeitsort. Wer in Hessen wohnt und in Bayern arbeitet, hat an bayerischen Feiertagen frei.'],
      ]} />
      <QuelleFeiertage />
    </>
  },
}

export const heuteFeiertag: Seite = {
  pfad: '/feiertage/heute/', kurz: 'Ist heute Feiertag?', hub: '/feiertage/', live: '2026-12-23',
  titel: (c) => `Ist heute Feiertag? ${lang(c.heute)} in allen Bundesländern`,
  beschreibung: (c) => { const f = feiertageAm(c.heute); return `${f.length ? `Ja, heute ist ${f.map((x) => x.name).join(' und ')}` : 'Nein, heute ist kein gesetzlicher Feiertag'} (${lang(c.heute)}). Übersicht für alle 16 Bundesländer, Österreich und die Schweiz.` },
  h1: () => 'Ist heute ein Feiertag?',
  inhalt: ({ heute: d }) => {
    const f = feiertageAm(d), fest = festtageAm(d), n = kommende(d)[0], j = jahr(d)
    const at = feiertageAT(j).find(([, t]) => gleich(t, d))
    const atNaechster = [...feiertageAT(j), ...feiertageAT(j + 1)].find(([, t]) => t > d)!
    const ch = d.getUTCMonth() === 7 && d.getUTCDate() === 1
    return <>
      <Antwort d={d}>
        <p className="gross">{f.length === 0 ? <><strong>Nein</strong>, heute ist in Deutschland kein gesetzlicher Feiertag.</>
          : f.some(bundesweit) ? <><strong>Ja</strong>, heute ist bundesweit Feiertag: {f.map((x) => x.name).join(' und ')}.</>
          : <><strong>Ja</strong>, aber nicht überall: Heute ist {f.map((x) => x.name).join(' und ')}.</>}</p>
        <p>Heute ist {voll(d)}.{fest.length > 0 && !f.length && ` Der Tag heißt auch ${fest.join(' und ')}, arbeitsfrei ist er dadurch nicht.`} Der nächste Feiertag ist {n.name} am {voll(n.datum)}, {inTagen(differenz(d, n.datum))}.</p>
      </Antwort>
      <section>
        <h2>Wo ist heute Feiertag? Alle Bundesländer</h2>
        <Tabelle kopf={['Bundesland', 'Heute Feiertag?', 'Nächster Feiertag']} zeilen={KUERZEL.map((l) => {
          const h = f.find((x) => x.laender.includes(l)), k = kommende(d, l)[0]
          return [LAENDER[l], h ? <strong className="ja">Ja, {h.name}{h.name === 'Mariä Himmelfahrt' && l === 'BY' && <small>{h.hinweis}</small>}</strong> : 'Nein', `${k.name}, ${kurz(k.datum)}`]
        })} />
        {f.some((x) => x.name === 'Fronleichnam') && <p>In Sachsen und Thüringen ist Fronleichnam nur in einzelnen, überwiegend katholischen Gemeinden Feiertag.</p>}
      </section>
      <section>
        <h2>Ist heute in Österreich oder der Schweiz Feiertag?</h2>
        <p><strong>Österreich:</strong> {at ? `Ja, heute ist ${at[0]}.` : `Nein. Der nächste gesetzliche Feiertag ist ${atNaechster[0]} am ${voll(atNaechster[1])}.`}</p>
        <p><strong>Schweiz:</strong> {ch ? 'Ja, heute ist der Bundesfeiertag.' : 'Heute ist kein landesweit einheitlicher Feiertag nach Bundesrecht.'} Der 1. August ist der einzige Feiertag, den der Bund für die ganze Schweiz festlegt. Alle anderen Feiertage regeln die Kantone.</p>
      </section>
      <section>
        <h2>Die nächsten Feiertage</h2>
        <Tabelle kopf={['Feiertag', 'Datum', 'Wo', 'Noch']} zeilen={kommende(d).slice(0, 6).map((x) => [x.name, voll(x.datum), wo(x), `${differenz(d, x.datum)} ${differenz(d, x.datum) === 1 ? 'Tag' : 'Tage'}`])} />
        <p>Alle Termine stehen in der <L zu="/feiertage/">Übersicht der Feiertage in Deutschland</L> und unter <L zu="/feiertage/2027/">Feiertage 2027</L>.</p>
      </section>
      <Fragen liste={[
        ['Haben heute die Geschäfte zu?', f.some(bundesweit) ? 'Ja, an bundesweiten Feiertagen bleiben die meisten Geschäfte geschlossen. Offen sind oft Tankstellen, Bahnhofsläden und Notdienste.' : d.getUTCDay() === 0 ? 'Heute ist Sonntag. Auch ohne Feiertag bleiben die meisten Geschäfte geschlossen.' : f.length ? 'In den oben mit Ja markierten Ländern bleiben die meisten Geschäfte zu. In den übrigen gelten die normalen Zeiten.' : 'Feiertagsbedingt nicht. Einzelne Läden können trotzdem abweichende Zeiten haben, besonders rund um Weihnachten und Silvester.'],
        ['Warum ist heute Feiertag, aber nicht bei mir?', 'Viele Feiertage gelten nur in einzelnen Bundesländern, weil jedes Land sein eigenes Feiertagsgesetz hat.'],
        ['Was ist der Unterschied zwischen Feiertag und Gedenktag?', 'An einem gesetzlichen Feiertag ruht die Arbeit grundsätzlich. An einem Gedenktag wie dem 27. Januar wird normal gearbeitet.'],
      ]} />
      <QuelleFeiertage />
    </>
  },
}

// Urlaub von/bis, eingesetzte Tage, freie Tage am Stück, Anlass, Geltung
const BRUECKEN: [string, string, number, string, number, string][] = [
  ['Heilige Drei Könige', '7. und 8. Januar', 2, '6. bis 10. Januar', 5, 'BW, BY, ST'],
  ['Vor Ostern', '22. bis 25. März', 4, '20. bis 29. März', 10, 'bundesweit'],
  ['Nach Ostern', '30. März bis 2. April', 4, '26. März bis 4. April', 10, 'bundesweit'],
  ['Rund um Ostern', '22. bis 25. März und 30. März bis 2. April', 8, '20. März bis 4. April', 16, 'bundesweit'],
  ['Christi Himmelfahrt', '7. Mai', 1, '6. bis 9. Mai', 4, 'bundesweit'],
  ['Himmelfahrt bis Pfingsten', '7. Mai und 10. bis 14. Mai', 6, '6. bis 17. Mai', 12, 'bundesweit'],
  ['Pfingsten', '18. bis 21. Mai', 4, '15. bis 23. Mai', 9, 'bundesweit'],
  ['Fronleichnam', '28. Mai', 1, '27. bis 30. Mai', 4, 'BW, BY, HE, NW, RP, SL'],
  ['Allerheiligen', '2. bis 5. November', 4, '30. Oktober bis 7. November', 9, 'BW, BY, NW, RP, SL'],
  ['Buß- und Bettag', '18. und 19. November', 2, '17. bis 21. November', 5, 'SN'],
  ['Zwischen den Jahren', '27. bis 31. Dezember', 5, '25. Dezember bis 2. Januar 2028', 9, 'bundesweit'],
]

export const jahr2027: Seite = {
  pfad: '/feiertage/2027/', kurz: 'Feiertage 2027', hub: '/feiertage/', live: '2026-12-23',
  titel: () => 'Feiertage 2027: Termine und Brückentage',
  beschreibung: () => 'Alle gesetzlichen Feiertage 2027 nach Bundesland mit Wochentag, den besten Brückentagen und Kalender-Download als ICS-Datei.',
  h1: () => 'Gesetzliche Feiertage 2027',
  inhalt: () => {
    const liste = feiertage(2027)
    const we = liste.filter((f) => bundesweit(f) && f.datum.getUTCDay() % 6 === 0)
    return <>
      <p className="einleitung">2027 gibt es neun bundesweite Feiertage. Vier davon fallen auf ein Wochenende: {we.map((f) => `${f.name} (${wochentag(f.datum)})`).join(', ')}. Ostersonntag ist am 28. März 2027.</p>
      <section>
        <h2>Alle Feiertage 2027 im Überblick</h2>
        <Tabelle kopf={['Datum', 'Feiertag', 'Gilt in']} zeilen={liste.map((f) => [<>{kurz(f.datum)}<small>{wochentag(f.datum)}</small></>, <strong key="n">{f.name}</strong>, <>{wo(f)}{f.hinweis && <small>{f.hinweis}</small>}</>])} />
      </section>
      <section>
        <h2>Feiertage 2027 in deinen Kalender laden</h2>
        <p>Die ICS-Datei funktioniert mit Google Kalender, Apple Kalender und Outlook. Wähle dein Bundesland, dann enthält sie nur die Tage, die bei dir gelten.</p>
        <form className="rechner" action="/feiertage.ics">
          <input type="hidden" name="jahr" value="2027" />
          <label>Bundesland<select name="land">{KUERZEL.map((l) => <option key={l} value={l}>{LAENDER[l]}</option>)}</select></label>
          <button>ICS-Datei laden</button>
        </form>
      </section>
      <section>
        <h2>Brückentage 2027: mehr frei mit wenig Urlaub</h2>
        <p>Am meisten lohnt sich 2027 die Zeit um Christi Himmelfahrt und Pfingsten: Mit sechs Urlaubstagen sind zwölf Tage am Stück frei. Gerechnet ist mit einer Arbeitswoche von Montag bis Freitag.</p>
        <Tabelle kopf={['Anlass', 'Urlaub nehmen', 'Urlaubstage', 'Frei am Stück', 'Freie Tage', 'Wo']} zeilen={BRUECKEN.map((b) => [...b])} />
        <p>Du planst andere Termine? Der <L zu="/datumsrechner/">Datumsrechner</L> zählt die Tage von Montag bis Freitag zwischen zwei Daten.</p>
      </section>
      <section>
        <h2>Wie viele Feiertage fallen 2027 auf einen Arbeitstag?</h2>
        <Tabelle kopf={['Bundesland', 'Feiertage gesamt', 'davon Montag bis Freitag']} zeilen={KUERZEL.map((l) => { const x = liste.filter((f) => f.laender.includes(l)); return [LAENDER[l], x.length, x.filter((f) => f.datum.getUTCDay() % 6 !== 0).length] })} />
      </section>
      <Fragen liste={[
        ['Wann ist Ostern 2027?', 'Karfreitag ist am 26. März, Ostersonntag am 28. März und Ostermontag am 29. März 2027. In der Nacht zum Ostersonntag beginnt außerdem die Sommerzeit.'],
        ['Welche Feiertage 2027 fallen auf ein Wochenende?', 'Bundesweit sind es der Tag der Arbeit (Samstag), der Tag der Deutschen Einheit (Sonntag) und beide Weihnachtstage (Samstag und Sonntag). Auch der Reformationstag liegt auf einem Sonntag.'],
        ['Wird der 1. Mai 2027 nachgeholt?', 'Nein. In Deutschland gibt es keinen Ersatztag, wenn ein Feiertag auf ein Wochenende fällt.'],
      ]} />
      <p>Mehr zur Rechtslage und zu den Ländern steht in der <L zu="/feiertage/">Übersicht der Feiertage in Deutschland</L>.</p>
      <QuelleFeiertage />
    </>
  },
}

export const silvester: Seite = {
  pfad: '/feiertage/silvester/', kurz: 'Silvester', hub: '/feiertage/', live: '2026-12-24',
  titel: (c) => `Silvester ${jahr(c.heute)}: Wochentag, Feiertag und Bedeutung`,
  beschreibung: (c) => `Silvester ${jahr(c.heute)} ist ein ${wochentag(datum(jahr(c.heute), 12, 31))}. Ob der 31. Dezember frei ist, woher der Name kommt und wann Feuerwerk erlaubt ist.`,
  h1: () => 'Wann ist Silvester?',
  inhalt: ({ heute }) => {
    const j = jahr(heute), s = datum(j, 12, 31), rest = differenz(heute, s)
    return <>
      <Antwort d={s}>
        <p className="gross">Silvester ist am <strong>{voll(s)}</strong>.</p>
        <p>{rest === 0 ? 'Silvester ist heute.' : rest === 1 ? 'Morgen ist Silvester.' : `Bis dahin sind es noch ${rest} Tage.`} Silvester ist immer am 31. Dezember, dem letzten Tag des Jahres.</p>
      </Antwort>
      <section>
        <h2>Ist Silvester ein Feiertag?</h2>
        <p>Nein. Der 31. Dezember ist in keinem Bundesland ein gesetzlicher Feiertag. Fällt er auf einen Werktag, wird grundsätzlich gearbeitet, sofern Arbeitsvertrag, Tarifvertrag oder Betrieb nichts anderes regeln. Erst <L zu="/feiertage/">Neujahr am 1. Januar</L> ist bundesweit frei.</p>
        <p>Viele Geschäfte schließen an Silvester früher. Prüfe die Öffnungszeiten am besten vor Ort.</p>
      </section>
      <section>
        <h2>Silvester in den nächsten Jahren</h2>
        <Tabelle kopf={['Jahr', 'Silvester', 'Neujahr']} zeilen={[0, 1, 2, 3, 4].map((n) => [j + n, wochentag(datum(j + n, 12, 31)), wochentag(datum(j + n + 1, 1, 1))])} />
      </section>
      <section>
        <h2>Woher kommt der Name Silvester?</h2>
        <p>Der Tag ist nach Papst Silvester I. benannt. Er starb am 31. Dezember 335, und dieser Tag wurde sein Gedenktag. Mit den heutigen Feiern hat der Papst nichts zu tun, nur sein Name blieb am Datum hängen.</p>
      </section>
      <section>
        <h2>Wann darf man Feuerwerk zünden?</h2>
        <p>Übliche Raketen und Böller sind für Erwachsene am 31. Dezember und am 1. Januar erlaubt. Verkauft werden sie nur an den letzten drei Werktagen des Jahres. In der Nähe von Kirchen, Krankenhäusern, Kinder- und Altenheimen ist das Zünden verboten. Viele Städte haben zusätzliche Verbotszonen.</p>
        <p className="klein-text">Stand: Dezember 2026, Quelle: <a href="https://www.oekotest.de/geld-versicherungen/silvester-2026-sollte-das-feuerwerk-verboten-werden_602427_1.html" rel="noopener">ÖKO-TEST</a>. Maßgeblich sind das Sprengstoffrecht und die Regeln deiner Stadt.</p>
      </section>
    </>
  },
}
