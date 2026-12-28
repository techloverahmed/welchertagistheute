import { Fragen, L, Tabelle } from '../components/ui'
import { iso, lang, monat, voll, wochentag } from '../lib/datum'
import { type Block, langeWochenenden, lohnend } from '../lib/bruecken'
import { KUERZEL, LAENDER, bundesweit, feiertage, type Land } from '../lib/feiertage'
import type { Seite } from '../lib/typen'

/** „7. und 10. bis 14. Mai“: Urlaubstage zu lesbaren Gruppen zusammenfassen, Wochenenden trennen nicht. */
function tageText(tage: Date[]) {
  const gruppen: Date[][] = []
  for (const t of tage) {
    const g = gruppen.at(-1)
    if (g && t.getTime() - g.at(-1)!.getTime() === 86_400_000) g.push(t)
    else gruppen.push([t])
  }
  const kurzform = (d: Date) => `${d.getUTCDate()}.${d.getUTCMonth() + 1}.`
  return gruppen.map((g) => (g.length === 1 ? kurzform(g[0]) : `${kurzform(g[0])}\u00a0–\u00a0${kurzform(g.at(-1)!)}`)).join(', ')
}
const spanne = (b: Block) => tageText([b.von]) + '\u00a0–\u00a0' + tageText([b.bis])
const j = 2027

export const brueckentage: Seite = {
  pfad: '/ratgeber/brueckentage-2027/', kurz: 'Brückentage 2027', hub: '/feiertage/2027/', live: '2026-12-29',
  titel: () => 'Brückentage 2027: so holst du am meisten Urlaub heraus',
  beschreibung: () => 'Brückentage 2027 für jedes Bundesland berechnet: mit 8 Urlaubstagen 16 Tage frei, mit einem einzigen Tag 4 Tage. Alle Termine in einer Tabelle.',
  h1: () => 'Brückentage 2027: so holst du am meisten Urlaub heraus',
  inhalt: ({ heute, q }) => {
    const land = KUERZEL.find((l) => l === q.land)
    // Niedersachsen hat 2027 außer den bundesweiten Feiertagen keinen weiteren an einem Arbeitstag.
    const liste = lohnend(j, land ?? 'NI'), frei = langeWochenenden(j, land ?? 'NI')
    const arbeitstage = (l: Land) => feiertage(j).filter((f) => f.laender.includes(l) && f.datum.getUTCDay() % 6 !== 0)
    return <>
      <p className="einleitung">Am meisten holst du 2027 rund um Ostern heraus: Mit <strong>8 Urlaubstagen</strong> hast du vom 20. März bis 4. April <strong>16 Tage am Stück frei</strong>. Der beste einzelne Brückentag ist Freitag, der 7. Mai, nach Christi Himmelfahrt. Er bringt vier freie Tage.</p>
      <section id="tabelle">
        <h2>Brückentage 2027 {land ? `in ${land === 'SL' ? 'dem Saarland' : LAENDER[land]}` : 'in ganz Deutschland'}</h2>
        <form className="rechner" action="/ratgeber/brueckentage-2027/#tabelle">
          <label>Bundesland<select name="land" defaultValue={land ?? ''} key={land}><option value="">Nur bundesweite Feiertage</option>{KUERZEL.map((l) => <option key={l} value={l}>{LAENDER[l]}</option>)}</select></label>
          <button>Berechnen</button>
        </form>
        <Tabelle titel="Lohnende Brückentage" kopf={['Urlaub nehmen', 'Frei']} zeilen={liste.map((b) => [
          <><strong>{b.urlaub.length} {b.urlaub.length === 1 ? 'Tag' : 'Tage'}: {tageText(b.urlaub)}</strong><small>{b.anlass.join(', ')}{iso(b.urlaub[0]) < iso(heute) && ' (schon vorbei)'}</small></>,
          <><strong>{b.tage} Tage</strong><small>{spanne(b)}</small></>,
        ])} />
        <p>Die Tabelle zeigt alle Zeiträume, in denen jeder Urlaubstag mindestens zwei freie Tage bringt. Gerechnet ist mit einer Arbeitswoche von Montag bis Freitag. Manche Zeiträume überschneiden sich, dann musst du dich für einen entscheiden.</p>
      </section>
      <section>
        <h2>Lange Wochenenden ganz ohne Urlaub</h2>
        <ul>{frei.map((b) => <li key={iso(b.von)}>{voll(b.von)} bis {wochentag(b.bis)}, {b.bis.getUTCDate()}. {monat(b.bis)}: {b.tage} Tage ({b.anlass.join(', ')})</li>)}</ul>
        {!land && <p>Je nach Bundesland kommen weitere dazu. In Berlin und Mecklenburg-Vorpommern fällt der Frauentag am 8. März auf einen Montag, in Thüringen der Weltkindertag am 20. September. Allerheiligen am 1. November ist ebenfalls ein Montag.</p>}
      </section>
      <section>
        <h2>Die besten Zeiträume im Detail</h2>
        <h3>Ostern: 8 Tage Urlaub, 16 Tage frei</h3>
        <p>Karfreitag ist am 26. März, Ostermontag am 29. März. Nimm die vier Tage davor und die vier Tage danach. Willst du nur eine Seite, reichen vier Urlaubstage für zehn freie Tage.</p>
        <h3>Himmelfahrt bis Pfingsten: 6 Tage Urlaub, 12 Tage frei</h3>
        <p>Zwischen Christi Himmelfahrt (6. Mai) und Pfingstmontag (17. Mai) liegen nur sechs Arbeitstage. So günstig liegen die beiden Feste jedes Jahr, denn der Abstand ist immer gleich.</p>
        <h3>Pfingsten bis Fronleichnam: 8 Tage Urlaub, 16 Tage frei</h3>
        <p>Das klappt in Baden-Württemberg, Bayern, Hessen, Nordrhein-Westfalen, Rheinland-Pfalz und im Saarland. Fronleichnam ist am 27. Mai, frei ist dann vom 15. bis 30. Mai.</p>
        <h3>Buß- und Bettag in Sachsen: 2 Tage Urlaub, 5 Tage frei</h3>
        <p>Der 17. November ist ein Mittwoch. Mit den zwei Tagen davor oder danach reicht es für ein verlängertes Wochenende. Mit vier Tagen sind es neun.</p>
      </section>
      <section>
        <h2>Warum 2027 kein gutes Jahr für Feiertage ist</h2>
        <p>Vier der neun bundesweiten Feiertage fallen auf ein Wochenende: der Tag der Arbeit, der Tag der Deutschen Einheit und beide Weihnachtstage. Nachgeholt werden sie nicht. Umso wichtiger sind Ostern und der Mai.</p>
        <Tabelle titel="Feiertage an Arbeitstagen" kopf={['Bundesland', 'Feiertage Mo bis Fr']} zeilen={KUERZEL.map((l) => [l, arbeitstage(l)] as const).sort((a, b) => b[1].length - a[1].length || LAENDER[a[0]].localeCompare(LAENDER[b[0]], 'de')).map(([l, f]) => [<>{LAENDER[l]}<small>{f.filter((x) => !bundesweit(x)).map((x) => x.name).join(', ') || 'Nur bundesweite Feiertage'}</small></>, f.length])} />
      </section>
      <section>
        <h2>Darf der Chef den Brückentag ablehnen?</h2>
        <p>Ja, aber nicht ohne Grund. Der Arbeitgeber muss deine Wünsche berücksichtigen. Ablehnen darf er, wenn dringende betriebliche Belange dagegensprechen oder andere Beschäftigte aus sozialen Gründen Vorrang haben. Das steht in § 7 des Bundesurlaubsgesetzes.</p>
        <p>An Brückentagen wollen viele gleichzeitig frei haben. Sprich dich deshalb früh im Team ab und lass dir den Urlaub bestätigen, bevor du etwas buchst.</p>
        <p className="klein-text">Quelle: <a href="https://www.gesetze-im-internet.de/burlg/BJNR000020963.html" rel="noopener">Bundesurlaubsgesetz</a>. Das ist eine allgemeine Information und keine Rechtsberatung.</p>
      </section>
      <Fragen liste={[
        ['Was ist ein Brückentag?', 'Ein Arbeitstag zwischen einem Feiertag und einem Wochenende. Nimmst du ihn frei, hast du mehrere Tage am Stück Pause. In Österreich heißt er Fenstertag.'],
        ['Wann ist der beste Brückentag 2027?', 'Freitag, der 7. Mai 2027. Donnerstag ist Christi Himmelfahrt, also sind mit einem Urlaubstag vier Tage frei. In Ländern mit Fronleichnam gilt das auch für Freitag, den 28. Mai.'],
        ['Lohnt sich Weihnachten 2027?', 'Weniger als sonst. Der 25. und 26. Dezember sind Samstag und Sonntag, und Neujahr 2028 ist ein Samstag. Für die Woche dazwischen brauchst du fünf Urlaubstage und hast neun Tage frei.'],
        ['Zählen Heiligabend und Silvester als Urlaubstage?', 'Beide sind keine Feiertage. 2027 fallen sie auf einen Freitag. Ohne Regelung im Vertrag oder Betrieb brauchst du dafür Urlaub.'],
      ]} />
      <p>Alle Termine mit Kalender-Download stehen unter <L zu="/feiertage/2027/">Gesetzliche Feiertage 2027</L>. Eigene Zeiträume rechnest du mit dem <L zu="/datumsrechner/">Datumsrechner</L> aus.</p>
      <p className="klein-text">Selbst berechnet nach den Feiertagsgesetzen der Länder, Stand {lang(new Date(Date.UTC(2026, 11, 28)))}. In Sachsen und Thüringen ist Fronleichnam in einzelnen Gemeinden frei, das ist hier nicht eingerechnet.</p>
    </>
  },
}
