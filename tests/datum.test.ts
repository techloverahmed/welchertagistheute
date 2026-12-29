import test from 'node:test'
import assert from 'node:assert/strict'
import { datum, differenz, ersterAdvent, heuteInBerlin, iso, istSchaltjahr, kalenderwoche, lesen, mondphase, nterWochentag, ostern, plus, tagDesJahres, wochentag } from '../lib/datum.ts'
import { feiertage, feiertageAm, KUERZEL } from '../lib/feiertage.ts'
import { islamisch, islamischeTage, ramadan, ramadanListe } from '../lib/islam.ts'
import { aktionstageAm, monatsliste } from '../lib/aktionstage.ts'
import { langeWochenenden, lohnend } from '../lib/bruecken.ts'
import { sonne, uhrzeit } from '../lib/sonne.ts'

test('Berliner Tageswechsel im Winter und Sommer', () => {
  assert.equal(iso(heuteInBerlin(new Date('2026-12-23T22:59:59Z'))), '2026-12-23')
  assert.equal(iso(heuteInBerlin(new Date('2026-12-23T23:00:00Z'))), '2026-12-24')
  assert.equal(iso(heuteInBerlin(new Date('2027-07-01T21:59:59Z'))), '2027-07-01')
  assert.equal(iso(heuteInBerlin(new Date('2027-07-01T22:00:00Z'))), '2027-07-02')
})
test('Ostern', () => {
  for (const [j, e] of [[2024, '2024-03-31'], [2025, '2025-04-20'], [2026, '2026-04-05'], [2027, '2027-03-28'], [2028, '2028-04-16'], [2038, '2038-04-25'], [1981, '1981-04-19'], [1954, '1954-04-18']] as const) assert.equal(iso(ostern(j)), e)
})
test('Kalenderwochen am Jahreswechsel', () => {
  assert.deepEqual(kalenderwoche(datum(2026, 12, 23)), { woche: 52, jahr: 2026 })
  assert.deepEqual(kalenderwoche(datum(2027, 1, 1)), { woche: 53, jahr: 2026 })
  assert.deepEqual(kalenderwoche(datum(2027, 1, 4)), { woche: 1, jahr: 2027 })
  assert.deepEqual(kalenderwoche(datum(2024, 12, 30)), { woche: 1, jahr: 2025 })
})
test('Tag des Jahres, Schaltjahr, Wochentag, Sommerzeit', () => {
  assert.equal(tagDesJahres(datum(2026, 12, 23)), 357)
  assert.equal(tagDesJahres(datum(2028, 12, 31)), 366)
  assert.deepEqual([1900, 2000, 2027, 2028].map(istSchaltjahr), [false, true, false, true])
  assert.equal(wochentag(datum(2026, 12, 23)), 'Mittwoch')
  assert.equal(iso(nterWochentag(2027, 3, 0, -1)), '2027-03-28')
  assert.equal(iso(nterWochentag(2027, 5, 0, 2)), '2027-05-09')
  assert.equal(differenz(datum(2027, 3, 1), datum(2027, 4, 1)), 31)
  assert.equal(iso(plus(datum(2026, 12, 23), 100)), '2027-04-02')
  assert.equal(lesen('2027-02-30'), null)
})
test('Advent und Mond', () => {
  assert.equal(iso(ersterAdvent(2026)), '2026-11-29')
  assert.equal(iso(ersterAdvent(2027)), '2027-11-28')
  assert.equal(iso(ersterAdvent(2022)), '2022-11-27')
  assert.equal(iso(ersterAdvent(2023)), '2023-12-03')
  assert.equal(mondphase(datum(2024, 1, 25)), 'Vollmond')
  assert.equal(mondphase(datum(2024, 4, 8)), 'Neumond')
})
test('Feiertage 2027 wie bei DGB und Kalenderpedia', () => {
  const f = Object.fromEntries(feiertage(2027).map((x) => [x.name, iso(x.datum)]))
  assert.equal(f['Karfreitag'], '2027-03-26')
  assert.equal(f['Christi Himmelfahrt'], '2027-05-06')
  assert.equal(f['Pfingstmontag'], '2027-05-17')
  assert.equal(f['Fronleichnam'], '2027-05-27')
  assert.equal(f['Buß- und Bettag'], '2027-11-17')
  const anzahl = Object.fromEntries(KUERZEL.map((l) => [l, feiertage(2027).filter((x) => x.laender.includes(l)).length]))
  assert.deepEqual(anzahl, { BW: 12, BY: 13, BE: 10, BB: 12, HB: 10, HH: 10, HE: 10, MV: 11, NI: 10, NW: 11, RP: 11, SL: 12, SN: 11, ST: 11, SH: 10, TH: 11 })
  assert.equal(feiertageAm(datum(2026, 12, 23)).length, 0)
})
test('Ramadan und islamischer Kalender (Umm al-Qura)', () => {
  assert.deepEqual(ramadanListe(datum(2026, 1, 1), 3).map((r) => [iso(r.start), iso(r.fest)]), [['2026-02-18', '2026-03-20'], ['2027-02-08', '2027-03-09'], ['2028-01-28', '2028-02-26']])
  for (const t of [datum(2027, 2, 7), datum(2027, 2, 8), datum(2027, 3, 8)]) assert.equal(iso(ramadan(t).start), '2027-02-08')
  assert.equal(iso(ramadan(datum(2027, 3, 9)).start), '2028-01-28')
  assert.deepEqual(islamisch(datum(2026, 6, 16)), { tag: 1, monat: 1, jahr: 1448 })
  const t = Object.fromEntries(islamischeTage(datum(2026, 12, 25)).map((x) => [x.regel, iso(x.datum)]))
  assert.equal(t['10. Dhu l-hiddscha'], '2027-05-16')
  assert.equal(t['12. Rabi al-auwal'], '2027-08-14')
})
test('Karneval', () => {
  assert.deepEqual([2027, 2028, 2029, 2030, 2031, 2032].map((j) => iso(plus(ostern(j), -48))), ['2027-02-08', '2028-02-28', '2029-02-12', '2030-03-04', '2031-02-24', '2032-02-09'])
})
test('Aktionstage im Februar', () => {
  const am = (name: string, j: number) => monatsliste(j, 2).filter((t) => t.eintraege.some((a) => a.name === name)).map((t) => iso(t.datum))
  assert.deepEqual([2024, 2025, 2026, 2027].map((j) => am('Safer Internet Day', j)), [['2024-02-06'], ['2025-02-11'], ['2026-02-10'], ['2027-02-09']])
  assert.deepEqual([am('Tag der Seltenen Krankheiten', 2027), am('Tag der Seltenen Krankheiten', 2028)], [['2027-02-28'], ['2028-02-29']])
  assert.ok(monatsliste(2027, 2).every((t) => t.eintraege.length))
  assert.equal(aktionstageAm(datum(2027, 3, 1)).some((a) => a.name.includes('Seltenen')), false)
})
test('Brückentage 2027', () => {
  const kurz = (land: 'NI' | 'BY' | 'SN') => lohnend(2027, land).map((b) => `${b.urlaub.length}:${b.tage}:${iso(b.von)}`)
  for (const x of ['8:16:2027-03-20', '1:4:2027-05-06', '6:12:2027-05-06']) assert.ok(kurz('NI').includes(x), x)
  assert.ok(kurz('BY').includes('8:16:2027-05-15') && !kurz('NI').includes('8:16:2027-05-15'))
  assert.ok(kurz('SN').includes('2:5:2027-11-13'))
  assert.deepEqual(langeWochenenden(2027, 'NI').map((b) => iso(b.von)), ['2027-01-01', '2027-03-26', '2027-05-15'])
})
test('Sonnenzeiten Berlin', () => {
  // Vergleichswerte: Ramadan-Kalender 2027 für Berlin (18 Grad), halaltrip.com
  for (const [t, m, a] of [['2027-02-08', '05:40', '17:05'], ['2027-02-22', '05:15', '17:32']] as const) {
    const d = new Date(t + 'T00:00Z'), min = (x: string) => Number(x.slice(0, 2)) * 60 + Number(x.slice(3))
    assert.ok(Math.abs(min(uhrzeit(sonne(d, 52.52, 13.41, -18).morgens)) - min(m)) <= 2)
    assert.ok(Math.abs(min(uhrzeit(sonne(d, 52.52, 13.41).abends)) - min(a)) <= 2)
  }
})
