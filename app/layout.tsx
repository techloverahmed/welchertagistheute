import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import { L } from '../components/ui'
import { NAME, SITE, betreiberVollstaendig } from '../lib/site'
import './globals.css'

const text = Barlow({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-text' })
const zahl = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-zahl' })

export const metadata: Metadata = { metadataBase: new URL(SITE), applicationName: NAME }
export const viewport: Viewport = { themeColor: '#0f3b4c' }

const MENUE = [['/datum-heute/', 'Datum'], ['/feiertage/', 'Feiertage'], ['/aktionstage/', 'Aktionstage'], ['/datumsrechner/', 'Rechner'], ['/tageszaehler/', 'Zähler']]
const FUSS = [['/ueber-uns/', 'Über uns'], ['/methodik/', 'Quellen und Methodik'], ...(betreiberVollstaendig ? [['/impressum/', 'Impressum']] : []), ['/datenschutz/', 'Datenschutz']]

// Zwei kleine Helfer: Kopieren-Knöpfe und Neuladen, wenn ein offener Tab über Mitternacht liegt.
const SKRIPT = `document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-kopie]');if(!b||!navigator.clipboard)return;navigator.clipboard.writeText(b.dataset.kopie).then(function(){b.textContent='Kopiert';setTimeout(function(){b.textContent='Kopieren'},1500)})});
function pruefe(){var m=document.querySelector('main[data-tag]');if(!m||document.hidden)return;var h=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());var k='neu-'+h;if(h>m.dataset.tag&&!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');location.reload()}}
document.addEventListener('visibilitychange',pruefe);setInterval(pruefe,60000);`

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${text.variable} ${zahl.variable}`}>
      <body>
        <a className="sprung" href="#inhalt">Zum Inhalt springen</a>
        <header className="kopf"><div>
          <L zu="/"><span className="marke">Welcher Tag ist heute<i>?</i></span></L>
          <nav aria-label="Hauptmenü"><ul>{MENUE.map(([p, n]) => <li key={p}><L zu={p}>{n}</L></li>)}</ul></nav>
        </div></header>
        {children}
        <footer className="fuss"><div>
          <p>Alle Angaben gelten für die Zeitzone Berlin.</p>
          <nav aria-label="Rechtliches"><ul>{FUSS.map(([p, n]) => <li key={p}><L zu={p}>{n}</L></li>)}</ul></nav>
        </div></footer>
        <script dangerouslySetInnerHTML={{ __html: SKRIPT }} />
      </body>
    </html>
  )
}
