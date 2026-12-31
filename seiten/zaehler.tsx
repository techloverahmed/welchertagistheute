import type { ReactNode } from 'react'
import { Antwort, Fragen, L, Tabelle, inTagen } from '../components/ui'
import { datum, differenz, ersterAdvent, gleich, iso, istSchaltjahr, jahr, kurz, lang, ostern, plus, voll, wochentag } from '../lib/datum'
import { islamisch, islamischLang, islamischeTage, islamischerTag, ramadan as ramadanAb, ramadanListe } from '../lib/islam'
import { ramadan2027 } from './ratgeber'
import type { Seite } from '../lib/typen'

const DC = { start: datum(2027, 1, 28), finale: datum(2027, 2, 14), folgen: 18 }

function dschungelStand(d: Date) {
  if (d < DC.start) return { text: `Das Dschungelcamp 2027 hat noch nicht begonnen.`, kurz: `Start ${inTagen(differenz(d, DC.start))}` }
  if (d > DC.finale) return { text: 'Das Dschungelcamp 2027 ist vorbei.', kurz: 'beendet' }
  const n = differenz(DC.start, d) + 1
  return { text: `Heute ist Tag ${n} von ${DC.folgen} im Dschungelcamp 2027.`, kurz: `Tag ${n} von ${DC.folgen}` }
}

function ramadanStand(d: Date) {
  const r = ramadanAb(d)
  if (d < r.start) return { text: `Der Ramadan ${r.jahr} beginnt voraussichtlich am ${voll(r.start)}.`, kurz: `Start ${inTagen(differenz(d, r.start))}, am ${kurz(r.start)}` }
  const n = differenz(r.start, d) + 1
  return { text: `Heute ist voraussichtlich der ${n}. Tag im Ramadan ${r.jahr}.`, kurz: `Tag ${n} von ${r.laenge}` }
}

export const hub: Seite = {
  pfad: '/tageszaehler/', kurz: 'Tageszähler', live: '2026-12-23',
  titel: () => 'Tageszähler: Der wievielte Tag ist heute?',
  beschreibung: () => 'Der wievielte Tag im Dschungelcamp, im Advent oder in der Fastenzeit ist heute? Alle Zähler mit aktuellem Stand und Countdown bis zum Start.',
  h1: () => 'Tageszähler: Der wievielte Tag ist heute?',
  inhalt: ({ heute: d }) => {
    const naechstes = (f: (j: number) => Date) => { const x = f(jahr(d)); return x >= d ? x : f(jahr(d) + 1) }
    const zeitraum = (name: ReactNode, start: (j: number) => Date, laenge: number, regel: string) => {
      const lauf = [jahr(d) - 1, jahr(d)].map(start).find((s) => d >= s && differenz(s, d) < laenge)
      const kommt = naechstes(start)
      return [name, lauf ? <strong key="s">Tag {differenz(lauf, d) + 1} von {laenge}</strong> : `Start ${inTagen(differenz(d, kommt))}, am ${kurz(kommt)}`, regel]
    }
    const adventStart = ersterAdvent(jahr(d)), heiligabend = datum(jahr(d), 12, 24)
    const imAdvent = d >= adventStart && d <= heiligabend
    return <>
      <p className="einleitung">Diese Zähler rechnen für heute, {voll(d)}. Läuft ein Zeitraum gerade, siehst du den aktuellen Tag. Sonst siehst du, wie lange es bis zum Start dauert.</p>
      <section>
        <h2>Alle Zähler auf einen Blick</h2>
        <Tabelle kopf={['Zeitraum', 'Stand heute', 'So wird gezählt']} zeilen={[
          [<L key="d" zu="/tageszaehler/dschungelcamp/">Dschungelcamp 2027</L>, dschungelStand(d).kurz, 'Tag 1 ist der 28. Januar 2027, der Abend der ersten Sendung'],
          ...(iso(d) >= ramadan.live ? [[<L key="r" zu="/tageszaehler/ramadan/">Ramadan {ramadanAb(d).jahr}</L>, ramadanStand(d).kurz, 'Tag 1 ist der erste Fastentag, berechnet nach dem Umm-al-Qura-Kalender']] : []),
          ['Advent', imAdvent ? <strong key="a">Tag {differenz(adventStart, d) + 1} von {differenz(adventStart, heiligabend) + 1}</strong> : `Start ${inTagen(differenz(d, naechstes(ersterAdvent)))}`, 'Vom 1. Advent bis Heiligabend'],
          zeitraum('Rauhnächte', (j) => datum(j, 12, 25), 12, 'Zwölf Nächte ab der Nacht vom 24. auf den 25. Dezember. Je nach Region beginnt die Zählung schon am 21. Dezember.'),
          zeitraum(iso(d) >= fastenzeit.live ? <L key="f" zu="/tageszaehler/fastenzeit/">Fastenzeit</L> : 'Fastenzeit', (j) => plus(ostern(j), -46), 46, 'Von Aschermittwoch bis Karsamstag. Ohne die sechs Sonntage sind es 40 Fastentage.'),
          zeitraum('Osterzeit', ostern, 50, 'Von Ostersonntag bis Pfingstsonntag'),
          zeitraum('Eisheilige', (j) => datum(j, 5, 11), 5, 'Vom 11. bis 15. Mai: Mamertus, Pankratius, Servatius, Bonifatius, Sophie'),
        ]} />
      </section>
      <section>
        <h2>Countdown bis zu bekannten Terminen</h2>
        <Tabelle kopf={['Termin', 'Datum', 'Tage']} zeilen={([
          ['Heiligabend', naechstes((j) => datum(j, 12, 24))], ['Silvester', naechstes((j) => datum(j, 12, 31))], ['Valentinstag', naechstes((j) => datum(j, 2, 14))],
          ['Rosenmontag', naechstes((j) => plus(ostern(j), -48))], ['Ostersonntag', naechstes(ostern)], ['Sommeranfang (21. Juni)', naechstes((j) => datum(j, 6, 21))],
        ] as [string, Date][]).sort((a, b) => a[1].getTime() - b[1].getTime()).map(([n, t]) => [n, voll(t), differenz(d, t) || 'heute'])} />
        <p>Für einen eigenen Termin nimmst du den <L zu="/datumsrechner/">Datumsrechner</L>.</p>
      </section>
      <section>
        <h2>Zählt der erste Tag mit?</h2>
        <p>Bei unseren Zählern ja. Der Starttag ist Tag 1, nicht Tag 0. Deshalb ist die Nummer des Tages immer um eins höher als die Zahl der vergangenen Tage. Beim Countdown zählen wir dagegen, wie oft es bis dahin noch Mitternacht wird.</p>
        <p>Du suchst die Nummer des Tages im Kalenderjahr? Die steht unter <L zu="/tag-des-jahres/">Tag des Jahres</L>. {istSchaltjahr(jahr(d)) ? 'Das laufende Jahr hat 366 Tage.' : 'Das laufende Jahr hat 365 Tage.'}</p>
      </section>
    </>
  },
}

export const dschungelcamp: Seite = {
  pfad: '/tageszaehler/dschungelcamp/', kurz: 'Dschungelcamp', hub: '/tageszaehler/', live: '2026-12-23',
  titel: () => 'Welcher Dschungelcamp-Tag ist heute? Dschungelcamp 2027',
  beschreibung: (c) => `${dschungelStand(c.heute).text} Es läuft vom 28. Januar bis 14. Februar 2027 mit 18 Folgen. Mit Tageszähler und Sendeplan.`,
  h1: () => 'Dschungelcamp: Welcher Tag ist heute?',
  inhalt: ({ heute: d }) => {
    const vor = d < DC.start, nach = d > DC.finale, n = differenz(DC.start, d) + 1
    return <>
      <Antwort d={d}>
        <p className="gross">{vor ? <>Noch <strong>{differenz(d, DC.start)} {differenz(d, DC.start) === 1 ? 'Tag' : 'Tage'}</strong> bis zum Dschungelcamp 2027.</> : nach ? <>Das Dschungelcamp 2027 ist <strong>vorbei</strong>.</> : <>Heute ist <strong>Tag {n} von {DC.folgen}</strong> im Dschungelcamp.</>}</p>
        <p>{vor ? `Los geht es am ${voll(DC.start)}, um 20:15 Uhr bei RTL und RTL+.` : nach ? `Das Finale lief am ${voll(DC.finale)}. Sobald die Termine der nächsten Staffel feststehen, startet der Zähler neu.` : gleich(d, DC.finale) ? 'Heute Abend um 20:15 Uhr läuft das Finale.' : `Die heutige Folge beginnt um 20:15 Uhr. Bis zum Finale ${differenz(d, DC.finale) === 1 ? 'ist es noch 1 Tag' : `sind es noch ${differenz(d, DC.finale)} Tage`}.`}</p>
      </Antwort>
      <section>
        <h2>Sendeplan: alle 18 Tage im Dschungelcamp 2027</h2>
        <Tabelle kopf={['Tag', 'Datum', 'Sendung']} zeilen={Array.from({ length: DC.folgen }, (_, i) => { const t = plus(DC.start, i); const h = gleich(t, d); return [h ? <strong key="t">Tag {i + 1} (heute)</strong> : `Tag ${i + 1}`, `${wochentag(t)}, ${lang(t)}`, i === 0 ? 'Auftakt, 20:15 Uhr' : i === 17 ? 'Finale, 20:15 Uhr' : 'Folge ' + (i + 1) + ', 20:15 Uhr'] })} />
        <p>Am Montag, 15. Februar, folgt „Das große Wiedersehen“ um 20:15 Uhr. „Das Nachspiel“ ist für Sonntag, den 28. Februar 2027, angekündigt.</p>
        <p className="klein-text">Quellen: <a href="https://www.prisma.de/news/tv/Dschungelcamp-2027-Kandidaten-Start-und-Sendetermine,58224712" rel="noopener">prisma</a> und <a href="https://www.stuttgarter-zeitung.de/panorama/jubilaeumsstaffel-rtl-verlaengert-dschungelcamp-auf-18-live-shows-79852546.html" rel="noopener">Stuttgarter Zeitung/dpa</a>, Stand 23. Dezember 2026. RTL kann den Sendeplan noch ändern.</p>
      </section>
      <section>
        <h2>So zählen wir die Dschungeltage</h2>
        <p>Tag 1 ist der Abend der ersten Sendung. Die Stars können schon vorher im Camp oder im Hotel sein, und in Australien ist es zur Sendezeit bereits der nächste Morgen. Unser Zähler richtet sich deshalb nach dem deutschen Sendedatum.</p>
        <p>Weitere Zähler, etwa für Advent und Fastenzeit, stehen in der <L zu="/tageszaehler/">Übersicht der Tageszähler</L>.</p>
      </section>
      <Fragen liste={[
        ['Wann beginnt das Dschungelcamp 2027?', 'Am Donnerstag, 28. Januar 2027, um 20:15 Uhr bei RTL.'],
        ['Wann ist das Finale?', 'Am Sonntag, 14. Februar 2027. Das ist der 18. Tag nach unserer Zählung.'],
        ['Wer moderiert das Dschungelcamp 2027?', 'Sonja Zietlow und Jan Köppen. Auch Dr. Bob ist wieder dabei.'],
        ['Wer ist im Dschungelcamp 2027 dabei?', 'Mit Stand vom 23. Dezember 2026 hat RTL noch keine Teilnehmer bestätigt.'],
      ]} />
      <p className="klein-text">Diese Seite ist unabhängig und steht in keiner Verbindung zu RTL.</p>
    </>
  },
}

export const ramadan: Seite = {
  pfad: '/tageszaehler/ramadan/', kurz: 'Ramadan', hub: '/tageszaehler/', live: '2026-12-25',
  titel: (c) => `Welcher Ramadan-Tag ist heute? Ramadan ${ramadanAb(c.heute).jahr}`,
  beschreibung: (c) => { const r = ramadanAb(c.heute); return `${ramadanStand(c.heute).text} Mit Tageszähler, Kalender bis zum ${lang(r.ende)} und dem heutigen islamischen Datum.` },
  h1: () => 'Ramadan: Welcher Tag ist heute?',
  inhalt: ({ heute: d }) => {
    const r = ramadanAb(d), laeuft = d >= r.start, n = differenz(r.start, d) + 1, rest = differenz(d, r.start)
    const i = islamisch(d), fest = i.monat === 10 && i.tag <= 3, besonders = islamischerTag(d)
    const qadr = plus(r.start, 26), zweiTage = (t: Date) => `${wochentag(plus(t, -1)).slice(0, 2)}, ${kurz(plus(t, -1))}, abends`
    return <>
      <Antwort d={d} daten={[['Islamisches Datum', islamischLang(d)], ['Erster Fastentag', kurz(r.start)], ['Ramadanfest', kurz(r.fest)]]}>
        <p className="gross">{laeuft ? <>Heute ist <strong>Tag {n} von {r.laenge}</strong> im Ramadan {r.jahr}.</> : fest ? <>Der Ramadan ist vorbei. Heute ist der <strong>{i.tag}. Tag des Ramadanfests</strong>.</> : <>Noch <strong>{rest} {rest === 1 ? 'Tag' : 'Tage'}</strong> bis zum Ramadan {r.jahr}.</>}</p>
        <p>{laeuft ? (gleich(d, r.ende) ? `Es ist voraussichtlich der letzte Fastentag. Morgen, am ${voll(r.fest)}, beginnt das Ramadanfest.` : `Der letzte Fastentag ist voraussichtlich ${voll(r.ende)}.`) : `${fest ? 'Der nächste Ramadan beginnt' : 'Der erste Fastentag ist'} voraussichtlich am ${voll(r.start)}.`} Je nach Gemeinde kann sich der Termin um einen Tag verschieben.</p>
      </Antwort>
      <section>
        <h2>Ramadan-Kalender {r.jahr}: alle Fastentage</h2>
        <Tabelle kopf={['Tag', 'Datum', 'Hinweis']} zeilen={Array.from({ length: r.laenge }, (_, k) => { const t = plus(r.start, k); return [gleich(t, d) ? <strong key="t">Tag {k + 1} (heute)</strong> : `Tag\u00a0${k + 1}`, `${wochentag(t).slice(0, 2)},\u00a0${kurz(t)}`, k === 0 ? 'Erster Fastentag' : k === 25 ? 'Am Abend beginnt die Nacht der Bestimmung' : k === r.laenge - 1 ? 'Letzter Fastentag' : ''] })} />
        <p>Danach folgt das Ramadanfest, auch Zuckerfest genannt, vom {lang(r.fest)} bis {lang(plus(r.fest, 2))}. Ein islamischer Monat hat 29 oder 30 Tage. {r.laenge === 29 ? 'Wird die Mondsichel am 29. Abend nicht gesehen, fasten manche Gemeinden einen Tag länger.' : 'Wird die Mondsichel schon am 29. Abend gesehen, endet das Fasten in manchen Gemeinden einen Tag früher.'}</p>
        <p className="klein-text">Berechnet nach dem <a href="https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm" rel="noopener">Umm-al-Qura-Kalender</a> (Universität Utrecht). Für 2027 nennt auch der <a href="https://www.milliyet.com.tr/ramazan/29-gunluk-ramazan-ne-zaman-basliyor-2027-ramazan-ayinin-ilk-sahur-kadir-gecesi-ve-bayram-tarihleri-7726082" rel="noopener">Kalender der türkischen Religionsbehörde Diyanet</a> den 8. Februar bis 8. März.</p>
        {iso(d) >= ramadan2027.live && r.jahr === 2027 && <p>Fastenzeiten für sechs Städte und die Frage, ob es 29 oder 30 Tage werden: <L zu="/ratgeber/ramadan-2027/">Ramadan 2027 im Detail</L>.</p>}
      </section>
      <section>
        <h2>Welcher Tag ist heute im islamischen Kalender?</h2>
        <p>Heute, am {voll(d)}, ist der <strong>{islamischLang(d)}</strong>. {besonders ? `Auf dieses Datum fällt: ${besonders.name}.` : 'Auf dieses Datum fällt keiner der Tage aus der Liste unten.'} Im Islam beginnt der neue Tag mit dem Sonnenuntergang. Nach Sonnenuntergang gilt also schon das nächste islamische Datum.</p>
        <h3>Die nächsten besonderen Tage im Islam</h3>
        <Tabelle kopf={['Anlass', 'Voraussichtlich']} zeilen={islamischeTage(d).map((t) => [<>{t.name}<small>{t.regel}</small></>, t.nacht ? zweiTage(t.datum) : `${wochentag(t.datum).slice(0, 2)}, ${kurz(t.datum)}`])} />
        <p>Alle Termine sind berechnet. Nicht jede Glaubensrichtung begeht alle diese Tage, und manche nutzen andere Daten.</p>
      </section>
      <section>
        <h2>Warum beginnt der Ramadan nicht überall am selben Tag?</h2>
        <p>Der Monat beginnt mit der neuen Mondsichel. Manche Länder und Gemeinden warten, bis sie tatsächlich gesehen wird. Andere legen den Termin vorab durch Berechnung fest. So kommt es zu einem Tag Unterschied.</p>
        <p>2026 war das gut zu sehen: In Saudi-Arabien begann der Ramadan am 18. Februar, der Koordinationsrat der Muslime in Deutschland nannte den 19. Februar. Verbindlich für dich ist der Termin deiner Moscheegemeinde.</p>
        <p className="klein-text">Quellen: <a href="https://www.zdfheute.de/panorama/ramadan-regeln-islam-100.html" rel="noopener">ZDFheute</a> und <a href="https://www.moroccoworldnews.com/2026/02/279177/ramadan-2026-officially-starts-in-germany-on-thursday/" rel="noopener">Morocco World News</a> mit den Angaben des Koordinationsrats.</p>
      </section>
      <section>
        <h2>Wann ist Ramadan in den nächsten Jahren?</h2>
        <Tabelle titel="Ramadan in den nächsten Jahren" kopf={['Beginn', 'Ende', 'Fest ab']} zeilen={ramadanListe(d, 4).map((x) => [kurz(x.start), kurz(x.ende), kurz(x.fest)])} />
        <p>Das islamische Jahr richtet sich nach dem Mond und hat 354 oder 355 Tage. Deshalb rückt der Ramadan in unserem Kalender jedes Jahr um etwa elf Tage nach vorn.</p>
      </section>
      <Fragen liste={[
        [`Wann beginnt der Ramadan ${r.jahr}?`, `Voraussichtlich am ${voll(r.start)}. Das erste Nachtgebet, das Tarawih, wird am Abend davor gebetet.`],
        [`Wann ist das Zuckerfest ${r.jahr}?`, `Voraussichtlich ab ${voll(r.fest)}. Es dauert drei Tage und ist in Deutschland kein gesetzlicher Feiertag.`],
        [`Wann ist die Nacht der Bestimmung ${r.jahr}?`, `Meist wird sie in der Nacht zum 27. Ramadan begangen. Das ist voraussichtlich die Nacht vom ${lang(plus(qadr, -1))} auf den ${lang(qadr)}.`],
        ['Von wann bis wann wird gefastet?', 'Jeden Tag von der Morgendämmerung bis zum Sonnenuntergang. Die genauen Zeiten hängen vom Ort ab und stehen im Gebetskalender deiner Moschee.'],
        ['Wer muss nicht fasten?', 'Ausgenommen sind unter anderem Kinder, Kranke, Schwangere, Stillende, ältere Menschen und Reisende.'],
      ]} />
    </>
  },
}

const FASTENSONNTAGE = ['Invokavit', 'Reminiszere', 'Okuli', 'Lätare', 'Judika', 'Palmsonntag']
/** Laufende oder nächste Fastenzeit. Am Ostersonntag beginnt der Countdown zum nächsten Jahr. */
export function fastenStand(d: Date) {
  const j = d < ostern(jahr(d)) ? jahr(d) : jahr(d) + 1
  const o = ostern(j), start = plus(o, -46), laeuft = d >= start
  const kalendertag = differenz(start, d) + 1
  const sonntage = laeuft ? Math.floor((kalendertag + 2) / 7) : 0 // Der erste Sonntag ist Kalendertag 5.
  return { j, o, start, laeuft, kalendertag, sonntage, sonntag: laeuft && d.getUTCDay() === 0, fastentag: kalendertag - sonntage }
}

export const fastenzeit: Seite = {
  pfad: '/tageszaehler/fastenzeit/', kurz: 'Fastenzeit', hub: '/tageszaehler/', live: '2027-01-01',
  titel: (c) => `Welcher Fastenzeit-Tag ist heute? Fastenzeit ${fastenStand(c.heute).j}`,
  beschreibung: (c) => { const f = fastenStand(c.heute); return `${f.laeuft ? (f.sonntag ? `Heute ist der ${f.sonntage}. Fastensonntag ${f.j}` : `Heute ist der ${f.fastentag}. von 40 Fastentagen ${f.j}`) : `Die Fastenzeit ${f.j} beginnt am ${voll(f.start)}`}. Sie endet am ${lang(plus(f.o, -1))}. Mit Kalender für alle 40 Tage.` },
  h1: () => 'Fastenzeit: Welcher Tag ist heute?',
  inhalt: ({ heute: d }) => {
    const f = fastenStand(d), rest = differenz(d, f.start), bisOstern = differenz(d, f.o)
    const wochen = [-1, 0, 1, 2, 3, 4, 5].map((w) => {
      // Woche 0 beginnt mit Invokavit. Davor liegen nur Aschermittwoch bis Samstag.
      const sonntag = plus(f.o, -42 + w * 7), von = w < 0 ? f.start : plus(sonntag, 1), bis = plus(sonntag, 6)
      const erster = w < 0 ? 1 : 5 + w * 6
      return { w, sonntag, von, bis, erster, letzter: w < 0 ? 4 : erster + 5, jetzt: d >= (w < 0 ? von : sonntag) && d <= bis }
    })
    return <>
      <Antwort d={d} daten={[['Aschermittwoch', kurz(f.start)], ['Karfreitag', kurz(plus(f.o, -2))], ['Ostersonntag', kurz(f.o)]]}>
        <p className="gross">{!f.laeuft ? <>Noch <strong>{rest} {rest === 1 ? 'Tag' : 'Tage'}</strong> bis zur Fastenzeit {f.j}.</> : f.sonntag ? <>Heute ist der <strong>{f.sonntage}. Fastensonntag</strong>. Er zählt nicht als Fastentag.</> : <>Heute ist <strong>Tag {f.fastentag} von 40</strong> der Fastenzeit.</>}</p>
        <p>{f.laeuft ? <>Mit den Sonntagen gerechnet ist es Tag {f.kalendertag} von 46. Bis Ostersonntag {bisOstern === 1 ? 'ist es noch 1 Tag' : `sind es noch ${bisOstern} Tage`}.</> : <>Sie beginnt am Aschermittwoch, {lang(f.start)}, und endet am Karsamstag, {lang(plus(f.o, -1))}.</>}</p>
      </Antwort>
      <section>
        <h2>Kalender: alle 40 Fastentage {f.j}</h2>
        <Tabelle titel={`Fastenkalender ${f.j}`} kopf={['Zeitraum', 'Fastentage']} zeilen={wochen.map((x) => [
          <>{x.jetzt ? <strong>{kurz(x.von)} bis {kurz(x.bis)} (jetzt)</strong> : `${kurz(x.von)} bis ${kurz(x.bis)}`}<small>{x.w < 0 ? 'Aschermittwoch bis Samstag' : x.w === 5 ? `Karwoche, nach Palmsonntag (${kurz(x.sonntag)})` : `Nach dem Sonntag ${FASTENSONNTAGE[x.w]} (${kurz(x.sonntag)})`}</small></>,
          `${x.erster} bis ${x.letzter}`,
        ])} />
        <p>Jede volle Woche hat sechs Fastentage von Montag bis Samstag. Der Sonntag davor zählt nicht mit.</p>
      </section>
      <section>
        <h2>Warum 40 Tage, obwohl es 46 sind?</h2>
        <p>Von Aschermittwoch bis Karsamstag vergehen 46 Tage. Darin liegen sechs Sonntage. An ihnen wird nicht gefastet, weil Christen sonntags die Auferstehung feiern. Es bleiben 40 Fastentage.</p>
        <p>Die Zahl kommt aus der Bibel: Jesus fastete 40 Tage in der Wüste. Wenn du sieben Wochen ohne Pause verzichtest, etwa auf Süßes oder Alkohol, passt für dich eher die Zählung mit 46 Tagen.</p>
        <p className="klein-text">Quellen: <a href="https://www.zdfheute.de/wissen/christliche-fastenzeit-fasten-ursprung-bedeutung-faq-100.html" rel="noopener">ZDFheute</a> und <a href="https://www.die-bibel.de/bibel-in-der-praxis/bibel-im-kirchenjahr/fastenzeit" rel="noopener">Deutsche Bibelgesellschaft</a>.</p>
      </section>
      <section>
        <h2>Welche Regeln gelten in der Fastenzeit?</h2>
        <p>Für Katholiken sind Aschermittwoch und Karfreitag strenge Fasttage, an denen auch kein Fleisch gegessen wird. An den übrigen Tagen entscheidet jeder selbst, worauf er verzichtet. Viele lassen Süßigkeiten, Alkohol oder soziale Medien weg.</p>
        <p>In der evangelischen Kirche heißt die Zeit Passionszeit. Feste Fastenregeln gibt es dort nicht, aber jedes Jahr die Aktion „7 Wochen Ohne“.</p>
        {f.j === 2027 && <p>2027 lautet ihr Motto „Probier’s mal! Sieben Wochen ohne Aber“. Das katholische Hilfswerk Misereor stellt seine Fastenaktion unter den Satz „Am Anfang steht Mut“. <span className="klein-text">Quelle: <a href="https://www.evangelisch.de/inhalte/261676/03-12-2026/evangelische-fastenaktion-2027-mit-motto-sieben-wochen-ohne-aber" rel="noopener">evangelisch.de</a></span></p>}
      </section>
      <section>
        <h2>Fastenzeit in den nächsten Jahren</h2>
        <Tabelle titel="Fastenzeit in den nächsten Jahren" kopf={['Beginn', 'Ende', 'Ostern']} zeilen={[0, 1, 2, 3, 4].map((n) => { const o = ostern(f.j + n); return [kurz(plus(o, -46)), kurz(plus(o, -1)), kurz(o)] })} />
        <p>Der Beginn hängt am Osterdatum. Direkt davor liegt der <L zu="/feiertage/karneval/">Karneval</L>.</p>
        {f.j === 2027 && <p>Die orthodoxen Kirchen rechnen anders. Ihre Große Fastenzeit beginnt 2027 am Montag, 15. März, und das orthodoxe Osterfest ist am 2. Mai. <span className="klein-text">Quelle: <a href="https://www.officeholidays.com/holidays/orthodox-lent" rel="noopener">Office Holidays</a></span></p>}
      </section>
      <Fragen liste={[
        [`Wann beginnt die Fastenzeit ${f.j}?`, `Am Aschermittwoch, ${lang(f.start)}.`],
        [`Wann endet die Fastenzeit ${f.j}?`, `Am Karsamstag, ${lang(plus(f.o, -1))}. Am Ostersonntag, ${lang(f.o)}, ist das Fasten vorbei.`],
        ['Darf man sonntags das Fasten brechen?', 'Nach kirchlicher Tradition ja. Die Sonntage gehören nicht zu den 40 Fastentagen.'],
        ['Ist die Fastenzeit dasselbe wie der Ramadan?', <>Nein. Die Fastenzeit ist christlich und führt auf Ostern hin. Der Ramadan ist der Fastenmonat im Islam. Zum Zähler: <L zu="/tageszaehler/ramadan/">Welcher Ramadan-Tag ist heute?</L></>],
      ]} />
    </>
  },
}
