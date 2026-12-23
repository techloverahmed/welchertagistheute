import { L } from '../components/ui'

export default function NichtGefunden() {
  return (
    <main id="inhalt">
      <h1>Diese Seite gibt es nicht</h1>
      <p className="einleitung">Vielleicht ist die Adresse falsch geschrieben, oder die Seite ist noch nicht erschienen.</p>
      <p><L zu="/">Welcher Tag ist heute?</L> · <L zu="/feiertage/">Feiertage</L> · <L zu="/datumsrechner/">Datumsrechner</L></p>
    </main>
  )
}
