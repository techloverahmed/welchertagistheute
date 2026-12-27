import { datum, nterWochentag, plus } from './datum.ts'

// Quellen, gegen die jeder Eintrag geprüft wurde.
export const QUELLEN = {
  un: { name: 'Vereinte Nationen', url: 'https://www.un.org/en/observances/list-days-weeks' },
  fd: { name: 'feiertage-deutschland.de', url: 'https://www.feiertage-deutschland.de/aktionstage/2027/' },
  kb: { name: 'karrierebibel.de', url: 'https://karrierebibel.de/kuriose-feiertage/' },
  sz: { name: 'Stuttgarter Zeitung', url: 'https://www.stuttgarter-zeitung.de/lokales/baden-wuerttemberg/tag-des-schneemanns-der-schneemann-ist-botschafter-und-kultfigur-78938137.html' },
  gi: { name: 'GIGA', url: 'https://www.giga.de/artikel/was-ist-der-weltknuddeltag--7ww2gq5ccv' },
  pb: { name: 'PAYBACK Ratgeber', url: 'https://www.payback.de/ratgeber/besser-leben/tag-der-jogginghose' },
  td: { name: 'timeanddate.com', url: 'https://www.timeanddate.com/holidays/fun/opposite-day' },
} as const

export type Aktionstag = { name: string; quelle: keyof typeof QUELLEN; text?: string }
export const offiziell = (a: Aktionstag) => a.quelle === 'un'

// Format: MM-TT|Quelle|Name|Erklärung. Mehrere Einträge pro Tag sind erlaubt.
const FEST = `
01-01|fd|Weltfriedenstag|Die katholische Kirche begeht ihn seit 1968 am Neujahrstag. Der Weltfriedenstag der UN liegt dagegen am 21. September.
01-01|kb|Tag des Glücksschweins
01-02|kb|Tag der Introvertierten
01-03|kb|Feiertag des Schlafens
01-04|un|Welt-Braille-Tag|Er erinnert an Louis Braille, den Erfinder der Blindenschrift, geboren am 4. Januar 1809.
01-04|kb|Tag der Mandarine
01-05|kb|Tag der Schlagsahne
01-05|fd|Tag des Vogels
01-06|kb|Tag des Kuschelns
01-08|fd|Männerbeobachtungstag
01-09|kb|Spiele-Gott-Tag
01-10|fd|Tag der Blockflöte
01-11|fd|Tag des deutschen Apfels
01-11|fd|Dankeschön-Tag
01-12|fd|Curry-Hühnchen-Tag
01-13|kb|Tag des Quietscheentchens
01-14|un|Welttag der Logik|Ein Tag der UNESCO. Er soll zeigen, wie viel Logik in Wissenschaft und Technik steckt.
01-14|kb|Zieh-dein-Haustier-an-Tag
01-15|fd|Wikipedia-Tag|Am 15. Januar 2001 ging die Wikipedia online.
01-16|kb|Nichts-Tag
01-16|fd|Tag der scharfen Gerichte
01-17|fd|Tag der Kinder-Erfinder
01-18|sz|Welttag des Schneemanns|Ins Leben gerufen hat ihn Cornelius Grätz aus Reutlingen.
01-18|fd|Winnie-Puuh-Tag|A. A. Milne, der Autor von Winnie Puuh, wurde am 18. Januar 1882 geboren.
01-19|kb|Tag des Popcorns
01-20|kb|Tag der Kaffeepause
01-21|gi|Weltknuddeltag|Er wurde erstmals 1986 in Caro im US-Bundesstaat Michigan begangen und heißt im Original National Hugging Day.
01-21|pb|Tag der Jogginghose|Vier Schüler aus Österreich verabredeten sich 2009, mit der ganzen Klasse in Jogginghose zur Schule zu gehen.
01-22|kb|Beantworte-die-Fragen-deiner-Katze-Tag
01-23|kb|Tag des Fußvermessens
01-24|un|Internationaler Tag der Bildung|Die UN werben an diesem Tag für das Recht auf Bildung.
01-24|fd|Tag des herzhaften Lachens
01-25|un|Internationaler Tag der Frauen im Multilateralismus|Ein Tag der UNESCO für mehr Frauen in der internationalen Zusammenarbeit.
01-25|td|Gegenteiltag|An diesem Tag sagt man das Gegenteil von dem, was man meint. Woher der Brauch stammt, ist nicht belegt.
01-26|un|Internationaler Tag der sauberen Energie
01-26|kb|Versteck-einen-Kuchen-Tag
01-27|un|Internationaler Tag des Gedenkens an die Opfer des Holocaust|Am 27. Januar 1945 wurde das Konzentrationslager Auschwitz befreit. In Deutschland ist der Tag seit 1996 nationaler Gedenktag.
01-28|un|Internationaler Tag des friedlichen Zusammenlebens
01-28|fd|Europäischer Datenschutztag|Am 28. Januar 1981 wurde die Datenschutzkonvention des Europarats zur Unterschrift ausgelegt.
01-28|fd|LEGO-Tag|Am 28. Januar 1958 wurde das Patent auf den LEGO-Stein angemeldet.
01-29|kb|Tag des Puzzles
01-29|fd|Tag des Blindenhundes
01-30|un|Welttag der vernachlässigten Tropenkrankheiten
01-31|kb|Rückwärts-Tag
01-31|fd|Tag der Straßenkinder
02-01|kb|Ändere-dein-Passwort-Tag
02-02|un|Welttag der Feuchtgebiete|Am 2. Februar 1971 wurde im iranischen Ramsar das Übereinkommen zum Schutz der Feuchtgebiete geschlossen.
02-02|fd|Murmeltiertag|In Punxsutawney in den USA soll das Murmeltier Phil zeigen, wie lange der Winter noch dauert. Sieht es seinen Schatten, bleibt es sechs Wochen kalt.
02-03|kb|Tag des Karottenkuchens
02-04|un|Internationaler Tag der Geschwisterlichkeit aller Menschen
02-04|fd|Weltkrebstag|Er geht auf einen Krebsgipfel am 4. Februar 2000 in Paris zurück. Träger ist die Weltkrebsorganisation UICC.
02-04|kb|Erzeuge-ein-Vakuum-Tag
02-05|fd|Welt-Nutella-Tag|Die US-Bloggerin Sara Rosso startete ihn 2007. Inzwischen betreut ihn der Hersteller Ferrero.
02-06|un|Internationaler Tag gegen weibliche Genitalverstümmelung
02-06|kb|Tag des Frozen Yogurt
02-07|kb|Tag der eulerschen Zahl|Die Zahl beginnt mit 2,7. In amerikanischer Schreibweise ist der 7. Februar 2/7.
02-08|kb|Tag des Koffeins
02-09|kb|In-der-Badewanne-lesen-Tag
02-10|un|Welttag der Hülsenfrüchte
02-10|un|Internationaler Tag des Arabischen Leoparden
02-10|fd|Tag des Feuerlöschers
02-11|un|Internationaler Tag der Frauen und Mädchen in der Wissenschaft
02-11|fd|Europäischer Tag des Notrufs 112|Das Datum 11.2. enthält die Nummer. Die EU hat den Tag 2009 eingeführt. Die 112 gilt in allen EU-Ländern und ist kostenlos.
02-11|fd|Welttag der Kranken|Ein Tag der katholischen Kirche, eingeführt von Papst Johannes Paul II.
02-12|un|Internationaler Tag zur Verhütung von gewalttätigem Extremismus
02-12|fd|Darwin-Tag|Charles Darwin wurde am 12. Februar 1809 geboren.
02-12|fd|Tag gegen den Einsatz von Kindersoldaten|Er heißt auch Red Hand Day, nach der roten Hand als Zeichen des Protests.
02-13|un|Welttag des Radios|Ein Tag der UNESCO. Am 13. Februar 1946 ging das Radio der Vereinten Nationen auf Sendung.
02-14|fd|Verschenk-ein-Buch-Tag
02-14|fd|Welt-Mettbrötchen-Tag
02-15|kb|Geh-Thaddäus-auf-die-Nerven-Tag|Thaddäus ist der genervte Nachbar von SpongeBob Schwammkopf.
02-16|kb|Tue-einem-Griesgram-einen-Gefallen-Tag
02-17|un|Tag der Widerstandsfähigkeit des Tourismus
02-17|kb|Tag des Milchkaffees
02-18|kb|Tag der fliegenden Milchkuh
02-19|kb|Tag der Wimpern
02-20|un|Welttag der sozialen Gerechtigkeit
02-20|kb|Toast-Hawaii-Tag
02-21|un|Internationaler Tag der Muttersprache|Die UNESCO wirbt an diesem Tag für den Erhalt aller Sprachen.
02-21|fd|Weltgästeführertag
02-22|fd|Tag der Weißwurst
02-22|fd|Thinking Day|Der Tag der Pfadfinderinnen und Pfadfinder. Am 22. Februar hatten Robert und Olave Baden-Powell Geburtstag.
02-23|kb|Welttag der Waschmaschine
02-23|fd|Tag des Hundekuchens
02-24|fd|Welttag der Barkeeper
02-25|kb|Tag der Schachtelsätze
02-26|kb|Um-Gottes-willen-Tag
02-27|fd|Tag des Eisbären
02-27|kb|Pokémon-Tag|Am 27. Februar 1996 erschienen in Japan die ersten Pokémon-Spiele für den Game Boy.
02-28|kb|Tag der Zahnfee
02-29|kb|Schalttag|Den 29. Februar gibt es nur in Schaltjahren.
03-01|un|Tag gegen Diskriminierung
03-03|un|Welttag des Artenschutzes
03-08|un|Internationaler Frauentag
03-10|un|Internationaler Tag der Richterinnen
03-20|un|Internationaler Tag des Glücks
03-21|un|Internationaler Tag gegen Rassendiskriminierung
03-21|un|Welttag der Poesie
03-21|un|Welt-Down-Syndrom-Tag
03-21|un|Internationaler Tag des Waldes
03-21|un|Internationaler Nouruz-Tag
03-22|un|Weltwassertag
03-23|un|Welttag der Meteorologie
03-24|un|Welttuberkulosetag
03-25|un|Gedenktag für die Opfer der Sklaverei
04-02|un|Welt-Autismus-Tag
04-04|un|Tag der Aufklärung über Minengefahr
04-05|un|Internationaler Tag des Gewissens
04-06|un|Internationaler Tag des Sports für Entwicklung und Frieden
04-07|un|Weltgesundheitstag
04-12|un|Internationaler Tag der bemannten Raumfahrt
04-14|un|Welt-Chagas-Tag
04-21|un|Welttag der Kreativität und Innovation
04-22|un|Tag der Erde
04-23|un|Welttag des Buches und des Urheberrechts
04-24|un|Internationaler Tag des Multilateralismus
04-25|un|Weltmalariatag
04-26|un|Welttag des geistigen Eigentums
04-26|un|Gedenktag an die Tschernobyl-Katastrophe
04-28|un|Welttag für Sicherheit und Gesundheit bei der Arbeit
04-30|un|Internationaler Tag des Jazz
05-02|un|Welt-Thunfisch-Tag
05-03|un|Internationaler Tag der Pressefreiheit
05-05|un|Welttag der portugiesischen Sprache
05-08|un|Tage des Gedenkens an die Opfer des Zweiten Weltkriegs
05-10|un|Internationaler Tag des Arganbaums
05-15|un|Internationaler Tag der Familie
05-16|un|Internationaler Tag des Lichts
05-16|un|Internationaler Tag des Zusammenlebens in Frieden
05-17|un|Weltfernmeldetag
05-20|un|Weltbienentag
05-21|un|Internationaler Tag des Tees
05-21|un|Welttag der kulturellen Vielfalt
05-22|un|Internationaler Tag der biologischen Vielfalt
05-29|un|Internationaler Tag der UN-Friedenssicherungskräfte
05-31|un|Weltnichtrauchertag
06-01|un|Weltelterntag
06-03|un|Weltfahrradtag
06-04|un|Tag der Kinder, die Opfer von Aggression wurden
06-05|un|Weltumwelttag
06-07|un|Welttag der Lebensmittelsicherheit
06-08|un|Welttag der Ozeane
06-12|un|Welttag gegen Kinderarbeit
06-13|un|Internationaler Tag der Aufklärung über Albinismus
06-14|un|Weltblutspendetag
06-15|un|Welttag gegen die Misshandlung älterer Menschen
06-17|un|Welttag gegen Wüstenbildung und Dürre
06-18|un|Tag der nachhaltigen Gastronomie
06-20|un|Weltflüchtlingstag
06-21|un|Internationaler Yogatag
06-21|un|Internationaler Tag der Sonnenwende
06-23|un|Internationaler Tag der Witwen
06-25|un|Tag des Seefahrers
06-26|un|Internationaler Tag gegen Drogenmissbrauch
06-26|un|Internationaler Tag zur Unterstützung der Folteropfer
06-29|un|Internationaler Tag der Tropen
06-30|un|Internationaler Tag der Asteroiden
06-30|un|Internationaler Tag des Parlamentarismus
07-11|un|Weltbevölkerungstag
07-15|un|Welttag für die Kompetenzen junger Menschen
07-18|un|Nelson-Mandela-Tag
07-20|un|Weltschachtag
07-25|un|Welttag zur Verhütung des Ertrinkens
07-28|un|Welt-Hepatitis-Tag
07-30|un|Internationaler Tag der Freundschaft
07-30|un|Welttag gegen Menschenhandel
08-09|un|Internationaler Tag der indigenen Völker
08-12|un|Internationaler Tag der Jugend
08-19|un|Welttag der humanitären Hilfe
08-21|un|Gedenktag für die Opfer des Terrorismus
08-23|un|Gedenktag an den Sklavenhandel und seine Abschaffung
08-29|un|Internationaler Tag gegen Nuklearversuche
08-30|un|Internationaler Tag der Opfer des Verschwindenlassens
08-31|un|Tag der Menschen afrikanischer Abstammung
09-05|un|Internationaler Tag der Wohltätigkeit
09-07|un|Tag der sauberen Luft für einen blauen Himmel
09-08|un|Weltalphabetisierungstag
09-15|un|Internationaler Tag der Demokratie
09-16|un|Tag für die Erhaltung der Ozonschicht
09-17|un|Welttag der Patientensicherheit
09-18|un|Internationaler Tag der Lohngleichheit
09-21|un|Internationaler Tag des Friedens
09-23|un|Internationaler Tag der Gebärdensprachen
09-26|un|Tag für die Abschaffung der Atomwaffen
09-27|un|Welttourismustag
09-28|un|Tag des Zugangs zu Informationen
09-29|un|Tag gegen Lebensmittelverschwendung
09-30|un|Internationaler Übersetzertag
10-01|un|Internationaler Tag der älteren Menschen
10-02|un|Internationaler Tag der Gewaltlosigkeit
10-05|un|Welttag der Lehrerinnen und Lehrer
10-09|un|Weltposttag
10-10|un|Welttag der seelischen Gesundheit
10-11|un|Internationaler Mädchentag
10-13|un|Internationaler Tag der Katastrophenvorbeugung
10-15|un|Internationaler Tag der Frauen in ländlichen Gebieten
10-16|un|Welternährungstag
10-17|un|Internationaler Tag für die Beseitigung der Armut
10-24|un|Tag der Vereinten Nationen
10-27|un|Welttag des audiovisuellen Erbes
10-31|un|Weltstädtetag
11-02|un|Tag gegen Straflosigkeit für Verbrechen an Journalisten
11-05|un|Welttag des Tsunami-Bewusstseins
11-10|un|Welttag der Wissenschaft
11-14|un|Weltdiabetestag
11-16|un|Internationaler Tag der Toleranz
11-19|un|Welttoilettentag
11-20|un|Weltkindertag der Vereinten Nationen
11-21|un|Welttag des Fernsehens
11-25|un|Internationaler Tag gegen Gewalt an Frauen
11-29|un|Tag der Solidarität mit dem palästinensischen Volk
12-01|un|Welt-Aids-Tag
12-02|un|Internationaler Tag für die Abschaffung der Sklaverei
12-03|un|Internationaler Tag der Menschen mit Behinderungen
12-05|un|Internationaler Tag des Ehrenamtes
12-05|un|Weltbodentag
12-07|un|Internationaler Tag der Zivilluftfahrt
12-09|un|Welt-Antikorruptionstag
12-10|un|Tag der Menschenrechte
12-11|un|Internationaler Tag der Berge
12-12|un|Tag der allgemeinen Gesundheitsversorgung
12-18|un|Internationaler Tag der Migranten
12-20|un|Internationaler Tag der menschlichen Solidarität
12-21|kb|Tag der Taschenlampe
12-23|kb|Festivus|Ein nicht ganz ernst gemeintes Fest, bekannt geworden durch die US-Serie Seinfeld.
12-24|kb|Tag des Kartoffelsalats mit Würstchen
12-25|kb|Der Tag ohne L|Ein Wortspiel mit dem englischen Noel, also: no L.
12-26|kb|Tag der Zuckerstange
12-27|un|Internationaler Tag der Vorbereitung auf Epidemien
12-27|kb|Tag des Früchtekuchens
12-28|kb|Tag des Kartenspiels
12-29|kb|Tag des Cellos
12-30|kb|Tag des Frühstücksspecks
12-31|kb|Entscheide-dich-endlich-Tag
`.trim().split('\n').map((z) => {
  const [tag, quelle, name, text] = z.split('|')
  return { tag, name, quelle: quelle as keyof typeof QUELLEN, text }
})

// Tage mit wechselndem Datum: Monat, Wochentag (0 = Sonntag), n-ter im Monat, Name
const BEWEGLICH: [number, number, number, string][] = [
  [4, 4, 4, 'Internationaler Girls in ICT Day'], [5, 6, 2, 'Weltzugvogeltag'], [7, 6, 1, 'Internationaler Tag der Genossenschaften'],
  [9, 4, -1, 'Welttag der Seeschifffahrt'], [10, 1, 1, 'Welttag des Wohn- und Siedlungswesens'], [10, 6, 2, 'Weltzugvogeltag'],
  [11, 4, 3, 'Welttag der Philosophie'], [11, 0, 3, 'Gedenktag für die Opfer des Straßenverkehrs'],
]

export function aktionstageAm(d: Date): Aktionstag[] {
  const schluessel = d.toISOString().slice(5, 10)
  const liste: Aktionstag[] = FEST.filter((a) => a.tag === schluessel)
  for (const [m, wt, n, name] of BEWEGLICH) {
    if (nterWochentag(d.getUTCFullYear(), m, wt, n).getTime() === d.getTime()) liste.push({ name, quelle: 'un' })
  }
  // Safer Internet Day: Dienstag zwischen dem 6. und 12. Februar
  if (d.getUTCMonth() === 1 && d.getUTCDay() === 2 && d.getUTCDate() >= 6 && d.getUTCDate() <= 12) liste.push({ name: 'Safer Internet Day', quelle: 'fd', text: 'Ein EU-Projekt startete ihn 2004. Heute wirbt er weltweit für mehr Sicherheit im Netz, das Datum wechselt jedes Jahr.' })
  if (d.getUTCMonth() === 1 && plus(d, 1).getUTCDate() === 1) liste.push({ name: 'Tag der Seltenen Krankheiten', quelle: 'fd', text: 'Immer am letzten Tag im Februar. Zum ersten Mal fand er am 29. Februar 2008 statt, dem seltensten Tag im Kalender.' })
  return liste.sort((a, b) => Number(offiziell(b)) - Number(offiziell(a)))
}

/** Alle Tage eines Monats mit ihren Einträgen. */
export function monatsliste(j: number, m: number) {
  const tage = new Date(Date.UTC(j, m, 0)).getUTCDate()
  return Array.from({ length: tage }, (_, i) => datum(j, m, i + 1)).map((d) => ({ datum: d, eintraege: aktionstageAm(d) }))
}
export const ANZAHL = FEST.length + BEWEGLICH.length + 2
