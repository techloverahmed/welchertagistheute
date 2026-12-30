import { Fragen, L, Tabelle } from '../components/ui'
import { datum, iso, kurz, lang, monat, plus, voll, wochentag } from '../lib/datum'
import { type Block, langeWochenenden, lohnend } from '../lib/bruecken'
import { KUERZEL, LAENDER, bundesweit, feiertage, type Land } from '../lib/feiertage'
import { sonne, uhrzeit } from '../lib/sonne'
import { karnevalStand } from './feiertage'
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

// Breite und Länge der Stadtmitte
const STAEDTE: [string, number, number][] = [['Berlin', 52.52, 13.41], ['Hamburg', 53.55, 9.99], ['Köln', 50.94, 6.96], ['Frankfurt', 50.11, 8.68], ['Stuttgart', 48.78, 9.18], ['München', 48.14, 11.58]]

export const ramadan2027: Seite = {
  pfad: '/ratgeber/ramadan-2027/', kurz: 'Ramadan 2027', hub: '/tageszaehler/ramadan/', live: '2026-12-30',
  titel: () => 'Ramadan 2027: Beginn, Ende und Fastentage',
  beschreibung: () => 'Ramadan 2027 beginnt voraussichtlich am 8. Februar und endet am 8. oder 9. März. Mit Fastenzeiten für sechs deutsche Städte und Regeln zum Ramadanfest.',
  h1: () => 'Ramadan 2027: Beginn, Ende und Fastentage',
  inhalt: () => {
    const tage = [datum(2027, 2, 8), datum(2027, 2, 22), datum(2027, 3, 8)]
    const dauer = (d: Date, b: number, l: number) => {
      const m = Math.round((sonne(d, b, l).abends.getTime() - sonne(d, b, l, -18).morgens.getTime()) / 60_000)
      return `${Math.floor(m / 60)}\u00a0Std. ${m % 60}\u00a0Min.`
    }
    return <>
      <p className="einleitung">Der Ramadan 2027 beginnt voraussichtlich am <strong>Montag, 8. Februar</strong>. Der letzte Fastentag ist nach den meisten Kalendern <strong>Montag, der 8. März</strong>. Danach folgt ab Dienstag, 9. März, das Ramadanfest. Gemeinden, die auf die Mondsichel warten, fasten womöglich einen Tag länger.</p>
      <section>
        <h2>Die wichtigsten Termine im Ramadan 2027</h2>
        <Tabelle titel="Termine im Ramadan 2027" kopf={['Termin', 'Datum']} zeilen={[
          ['Erstes Tarawih-Gebet', 'So, 7. Februar, abends'],
          [<strong key="1">Erster Fastentag</strong>, 'Mo, 8. Februar'],
          ['Nacht der Bestimmung (Lailat al-Qadr)', 'Fr, 5. März, abends'],
          [<strong key="2">Letzter Fastentag</strong>, <>Mo, 8. März<small>bei 30 Tagen: Di, 9. März</small></>],
          [<strong key="3">Ramadanfest (Zuckerfest)</strong>, <>Di, 9. bis Do, 11. März<small>bei 30 Tagen: Mi, 10. bis Fr, 12. März</small></>],
        ]} />
        <p>Der wievielte Fastentag gerade ist, zeigt dir der <L zu="/tageszaehler/ramadan/">Ramadan-Tageszähler</L>. Dort steht auch der Kalender mit allen Tagen.</p>
      </section>
      <section>
        <h2>29 oder 30 Tage: warum das Ende noch offen ist</h2>
        <p>Der Beginn ist recht sicher. Neumond ist am Samstag, 6. Februar 2027, um 16:56 Uhr. Am Sonntagabend ist die neue Sichel also gut einen Tag alt und bei klarem Himmel zu sehen.</p>
        <p>Beim Ende ist es anders. Der nächste Neumond ist am Montag, 8. März, um 10:29 Uhr. Am selben Abend ist der Mond erst rund acht Stunden alt. So eine junge Sichel ist mit bloßem Auge nicht zu erkennen.</p>
        <Tabelle titel="Kalender und Mondsichtung" kopf={['So wird bestimmt', 'Fest ab']} zeilen={[
          [<>Kalender im Voraus<small>zum Beispiel Diyanet und Umm al-Qura, 29 Fastentage</small></>, '9.\u00a0März'],
          [<>Sichtung der Mondsichel<small>mit bloßem Auge, 30 Fastentage</small></>, '10.\u00a0März'],
        ]} />
        <p>Für die Mondsichtung ist das unsere Folgerung aus den Neumondzeiten. Auch Medien in den Emiraten nennen beide Daten. Richte dich nach deiner Moscheegemeinde, sie gibt den Termin rechtzeitig bekannt.</p>
        <p className="klein-text">Quellen: Neumond nach <a href="https://www.sterngucker.de/mond/mondkalender-2027/" rel="noopener">sterngucker.de</a>, Kalender nach <a href="https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm" rel="noopener">Universität Utrecht</a> und <a href="https://www.milliyet.com.tr/ramazan/29-gunluk-ramazan-ne-zaman-basliyor-2027-ramazan-ayinin-ilk-sahur-kadir-gecesi-ve-bayram-tarihleri-7726082" rel="noopener">Milliyet</a> (Diyanet), beide Festdaten bei <a href="https://gulfnews.com/uae/when-will-ramadan-2027-begin-uae-astronomers-share-latest-moon-sighting-forecasts-1.500705567" rel="noopener">Gulf News</a>.</p>
      </section>
      <section>
        <h2>Wie lange wird 2027 am Tag gefastet?</h2>
        <p>Am Anfang gut elf Stunden, am Ende gut dreizehn. Gefastet wird von der Morgendämmerung bis zum Sonnenuntergang, und die Tage werden im Februar schnell länger.</p>
        {tage.map((t, i) => <div key={i}>
          <h3>{['Erster Fastentag', 'Mitte des Ramadan', 'Letzter Fastentag'][i]}: {lang(t)}</h3>
          <Tabelle titel={`Fastenzeiten am ${lang(t)}`} kopf={['Stadt', 'Beginn', 'Ende', 'Dauer']} zeilen={STAEDTE.map(([n, b, l]) => [n, uhrzeit(sonne(t, b, l, -18).morgens), uhrzeit(sonne(t, b, l).abends), dauer(t, b, l)])} />
        </div>)}
        <p>Die Zeiten sind berechnet. Beginn ist der Moment, in dem die Sonne 18 Grad unter dem Horizont steht. Manche Moscheen nehmen einen anderen Winkel oder rechnen ein paar Minuten Sicherheit dazu. Zum Fasten gilt deshalb der Gebetskalender deiner Moschee.</p>
      </section>
      <section>
        <h2>Haben Schüler und Beschäftigte am Zuckerfest frei?</h2>
        <p>Das Ramadanfest ist in keinem Bundesland ein gesetzlicher Feiertag. Muslimische Kinder können sich aber für das Fest vom Unterricht befreien lassen. Die Regeln macht jedes Land selbst:</p>
        <ul>
          <li><strong>Hamburg:</strong> ein freier Tag auf Antrag, wahlweise am 9. oder 10. März 2027.</li>
          <li><strong>Bremen:</strong> Als Festtag ist der 9. März 2027 genannt. An den Feiertagen der eigenen Religion sind Schüler befreit.</li>
          <li><strong>Berlin:</strong> Schüler können an religiösen Feiertagen ihres Bekenntnisses befreit werden. Beschäftigte sollen einen Gottesdienst besuchen können, wenn keine dringenden betrieblichen Gründe dagegensprechen.</li>
        </ul>
        <p>In den anderen Ländern fragst du am besten früh in der Schule nach. Im Job hilft meist ein Urlaubstag. Weil das genaue Datum wechseln kann, kläre am besten beide Tage ab.</p>
        <p className="klein-text">Quellen: <a href="https://www.bs27-hamburg.de/files/aid/inhalt/dokumente/berufsschule/Feiertagsregelung%202026-2027%20-%20Anlage.pdf" rel="noopener">Hamburger Feiertagsregelung 2026/27</a>, <a href="https://www.bildung.bremen.de/sixcms/media.php/13/11252-Mitteilung%2B46-2026.pdf" rel="noopener">Bildungsbehörde Bremen</a>, <a href="https://www.berlin.de/sen/inneres/buerger-und-staat/verfassungs-und-verwaltungsrecht/artikel.1435639.php" rel="noopener">Land Berlin</a>.</p>
      </section>
      <section>
        <h2>Ramadan und Karneval am selben Tag</h2>
        <p>2027 fällt der erste Fastentag auf den Rosenmontag. Zwei Tage später, am Aschermittwoch, beginnt auch die christliche Fastenzeit. Der Ramadan rückt jedes Jahr um etwa elf Tage nach vorn, 2028 beginnt er voraussichtlich schon am 28. Januar.</p>
      </section>
      <Fragen liste={[
        ['Wann fängt Ramadan 2027 in Deutschland an?', 'Voraussichtlich am Montag, 8. Februar 2027. Das erste Fasten beginnt an diesem Morgen mit der Dämmerung.'],
        ['Wann ist Ramadan 2027 zu Ende?', 'Nach den meisten Kalendern mit dem Sonnenuntergang am Montag, 8. März. Bei 30 Fastentagen ist es Dienstag, der 9. März.'],
        ['Wann ist Zuckerfest 2027?', 'Voraussichtlich vom 9. bis 11. März 2027. Wer nach Mondsichtung geht, feiert womöglich erst ab dem 10. März.'],
        ['Was wünscht man zum Ramadan?', '„Ramadan Mubarak“ oder „Ramadan Karim“, auf Deutsch etwa „Gesegneten Ramadan“. Zum Fest sagt man „Eid Mubarak“ oder auf Türkisch „Bayramınız kutlu olsun“.'],
      ]} />
    </>
  },
}

// Kachel im Raster (Spalte, Zeile), Name im Kürzel-Feld, vorherrschender Begriff, Einzelheiten
const NARREN: [Land, number, number, '' | 'Karneval' | 'Fastnacht' | 'Fasching', string][] = [
  ['BW', 3, 4, 'Fastnacht', 'Schwäbisch-alemannisch „Fasnet“, im Norden auch „Fasnacht“'],
  ['BY', 4, 4, 'Fasching', 'In Franken auch „Fasenacht“, in Bayerisch-Schwaben „Fasnet“'],
  ['BE', 4, 2, 'Karneval', 'Ruf: „Heijo“'],
  ['BB', 5, 2, 'Fasching', 'Karneval ist ebenso üblich, viel gefeiert wird in Cottbus'],
  ['HB', 1, 2, 'Karneval', 'Seit 1986 als Samba-Karneval, Ruf: „Ahoi“'],
  ['HH', 3, 1, '', 'Im Umland gibt es den Brauch „Faslam“'],
  ['HE', 2, 3, 'Fastnacht', 'Auch „Fassenacht“, Ruf: „Helau“'],
  ['MV', 4, 1, '', 'In unseren Quellen nicht genannt'],
  ['NI', 2, 2, 'Karneval', 'Zum Beispiel in Braunschweig und Osnabrück'],
  ['NW', 1, 3, 'Karneval', 'Köln ruft „Alaaf“, Düsseldorf „Helau“'],
  ['RP', 2, 4, 'Fastnacht', 'In Mainz „Fassenacht“ mit „Helau“, am Rhein weiter nördlich Karneval'],
  ['SL', 1, 4, 'Fastnacht', 'Auch „Faasend“, Ruf: „Alleh hopp“'],
  ['SN', 4, 3, 'Fasching', 'Auch Karneval, bekannt ist der Umzug in Radeburg'],
  ['ST', 3, 2, 'Karneval', 'Zum Beispiel in Köthen'],
  ['SH', 2, 1, 'Karneval', 'Hochburg ist Marne'],
  ['TH', 3, 3, 'Karneval', 'Hochburg ist Wasungen, dort ruft man „Ahoi“'],
]

export const narrenzeit: Seite = {
  pfad: '/ratgeber/karneval-fasching-fastnacht/', kurz: 'Karneval, Fasching oder Fastnacht?', hub: '/feiertage/karneval/', live: '2026-12-31',
  titel: () => 'Karneval, Fasching, Fastnacht: Unterschied und Termine',
  beschreibung: () => 'Karneval am Rhein, Fastnacht im Südwesten, Fasching in Bayern: Was die Wörter bedeuten, wo man wie sagt und wann es losgeht. Mit Karte und Terminen.',
  h1: () => 'Karneval, Fasching, Fastnacht: Unterschied und Termine',
  inhalt: ({ heute }) => {
    const k = karnevalStand(heute), basel = plus(k.ascher, 5)
    const kt = (d: Date) => `${wochentag(d).slice(0, 2)},\u00a0${kurz(d)}`
    return <>
      <p className="einleitung">Alle drei Wörter meinen dasselbe: das Feiern vor der Fastenzeit. Der Unterschied liegt in der Region und im Brauch. <strong>Karneval</strong> sagt man vor allem am Rhein, <strong>Fastnacht</strong> oder Fasnet im Südwesten, <strong>Fasching</strong> in Bayern, Sachsen und Österreich.</p>
      <section>
        <h2>Karte: Wo sagt man was?</h2>
        <div className="narrenkarte" aria-hidden="true">{NARREN.map(([l, x, y, b]) => <div key={l} className={b.toLowerCase() || 'ohne'} style={{ gridColumn: x, gridRow: y }}><b>{l}</b><span>{b || '–'}</span></div>)}</div>
        <p className="klein-text">Vereinfachte Karte: Jede Kachel steht für ein Bundesland und zeigt das übliche Wort. In Wirklichkeit verlaufen die Grenzen quer durch die Länder.</p>
        <Tabelle titel="Begriffe nach Bundesland" kopf={['Bundesland', 'Üblich']} zeilen={NARREN.map(([l, , , b, text]) => [LAENDER[l], <><strong>{b || 'Kein fester Begriff'}</strong><small>{text}</small></>])} />
        <p className="klein-text">Quellen: <a href="https://archiv.nationalatlas.de/wp-content/art_pdf/Band10_60-61_archiv.pdf" rel="noopener">Nationalatlas Deutschland</a>, <a href="https://www.zdfheute.de/panorama/karneval-fasching-fastnacht-traditionen-session-100.html" rel="noopener">ZDFheute</a>, <a href="https://www.goethe.de/ins/ca/de/kul/loe/mag/21159744.html" rel="noopener">Goethe-Institut</a>, Wikipedia zu <a href="https://de.wikipedia.org/wiki/Karneval,_Fastnacht_und_Fasching" rel="noopener">Begriffen</a> und <a href="https://de.wikipedia.org/wiki/Karnevals-,_Fastnachts-_und_Faschingshochburgen" rel="noopener">Hochburgen</a>.</p>
      </section>
      <section>
        <h2>Was bedeuten die Wörter?</h2>
        <Tabelle titel="Herkunft der Wörter" kopf={['Wort', 'Herkunft']} zeilen={[
          [<strong key="1">Karneval</strong>, 'Vermutlich vom lateinischen „carne vale“ oder „carne levare“, also „Fleisch, leb wohl“ oder „Fleisch wegnehmen“. Ganz sicher ist das nicht.'],
          [<strong key="2">Fastnacht</strong>, 'Von „fasta“ (Fasten) und „naht“ (Vorabend). Gemeint war zuerst nur der Abend vor der Fastenzeit.'],
          [<strong key="3">Fasching</strong>, 'Vom mittelhochdeutschen „vast-schanc“, dem Ausschank von Alkohol vor der Fastenzeit.'],
        ]} />
        <p className="klein-text">Quelle: <a href="https://www.zdfheute.de/panorama/karneval-fastnacht-begriff-100.html" rel="noopener">ZDFheute</a>.</p>
      </section>
      <section>
        <h2>Wie wird wo gefeiert?</h2>
        <h3>Rheinischer Karneval</h3>
        <p>Sitzungen, Büttenreden, Garden in Uniform und große Umzüge mit Motivwagen, die sich über die Politik lustig machen. Höhepunkt ist der Rosenmontag. In Köln regiert das Dreigestirn aus Prinz, Bauer und Jungfrau. Am letzten Abend wird der Nubbel verbrannt, eine Strohpuppe.</p>
        <h3>Schwäbisch-alemannische Fasnet</h3>
        <p>Hier trägt man ein „Häs“, also ein festes Gewand mit geschnitzter Holzmaske. Beides wird oft über Generationen vererbt. Statt Prunkwagen ziehen Hexen, Teufel und Narren zu Fuß durch die Stadt. Berühmt ist der Narrensprung in Rottweil.</p>
        <h3>Fasching</h3>
        <p>Umzüge spielen eine kleinere Rolle. In München gehören vor allem Bälle dazu, in Dietfurt der „Chinesenfasching“ am Donnerstag vor Aschermittwoch.</p>
      </section>
      <section>
        <h2>Wann geht es los und wann ist Schluss?</h2>
        <p>Im Rheinland beginnt die Session am 11. November um 11:11 Uhr. Im Südwesten startet die Fasnet dagegen meist erst am Dreikönigstag, dem 6. Januar. Die Haupttage richten sich überall nach Ostern:</p>
        <Tabelle titel={`Termine ${k.j}`} kopf={['Tag', String(k.j)]} zeilen={[
          [<>Donnerstag<small>Weiberfastnacht, Schmotziger Dunschtig, Unsinniger Donnerstag</small></>, kt(k.weiber)],
          [<>Montag<small>Rosenmontag, Fasnetsmendig</small></>, kt(k.rosen)],
          [<>Dienstag<small>Fastnachtsdienstag, Faschingsdienstag, Veilchendienstag</small></>, kt(plus(k.ascher, -1))],
          [<>Aschermittwoch<small>Ende, außer in Basel und bei der Bauernfasnacht</small></>, kt(k.ascher)],
          [<>Basler Fasnacht<small>Morgestraich um 4 Uhr früh, sie dauert drei Tage</small></>, kt(basel)],
        ]} />
        <p>Alle Tage und die Termine der nächsten Jahre stehen unter <L zu="/feiertage/karneval/">Wann ist Karneval?</L></p>
      </section>
      <section>
        <h2>Warum feiert Basel eine Woche später?</h2>
        <p>Das ist ein Rest der alten Fastenregel. Früher begann die Fastenzeit später, weil die Sonntage mitzählten. Die Synode von Benevent nahm 1091 die Sonntage vom Fasten aus. Damit es bei 40 Fastentagen blieb, rückte der Beginn nach vorn auf den Aschermittwoch.</p>
        <p>Basel und einige Orte in Südbaden, der Schweiz und Vorarlberg blieben beim alten Termin. Man nennt ihn dort Alte Fastnacht oder Bauernfasnacht.</p>
        <p className="klein-text">Quellen: <a href="https://austria-forum.org/af/AustriaWiki/Alte_Fastnacht" rel="noopener">Austria-Forum</a>, <a href="https://www.basel.com/de/basel-besuchen/veranstaltungen/basler-fasnacht" rel="noopener">Basel Tourismus</a> und <a href="https://www.schwarzwald-tourismus.info/erleben/ausflugsziele/alemannische-fastnacht" rel="noopener">Schwarzwald Tourismus</a>.</p>
      </section>
      <Fragen liste={[
        ['Ist Karneval dasselbe wie Fasching?', 'Im Kern ja. Beides ist das Feiern vor der Fastenzeit, mit denselben Haupttagen. Der Name und die Bräuche hängen von der Region ab.'],
        ['Heißt es Helau oder Alaaf?', 'In Köln ruft man Alaaf, in Düsseldorf, Mainz und Hessen Helau. Wer das verwechselt, fällt auf.'],
        ['Warum ist die Elf die Narrenzahl?', 'Das ist nicht eindeutig geklärt. Eine Deutung: Die Elf steht für Gleichheit unter der Narrenkappe, eine Eins neben der anderen.'],
        ['Ist an Fasching schulfrei?', 'Das regelt jedes Bundesland selbst. In einigen gibt es Faschings- oder Winterferien, in anderen legen die Schulen freie Tage fest. Ein gesetzlicher Feiertag ist keiner der Tage.'],
      ]} />
    </>
  },
}
