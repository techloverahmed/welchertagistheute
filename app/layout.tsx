import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import { L } from '../components/ui'
import { GTM_ID, NAME, SITE, betreiberVollstaendig } from '../lib/site'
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

// Google Tag Manager lädt nur nach Zustimmung. Die Wahl gilt 180 Tage und lässt sich im Fuß der Seite ändern.
const EINWILLIGUNG = `(function(){var K='einwilligung',b=document.getElementById('einwilligung'),w=null;
function lies(){try{var x=JSON.parse(localStorage.getItem(K));return x&&Date.now()-x.zeit<15552e6?x.wahl:null}catch(e){return null}}
function merke(v){w=v;try{localStorage.setItem(K,JSON.stringify({wahl:v,zeit:Date.now()}))}catch(e){}}
function lade(){if(window.google_tag_manager||document.getElementById('gtm'))return;window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.id='gtm';s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s)}
function raeume(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_g(a|id|at|cl)/.test(n)){['',';domain='+location.hostname,';domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d})}})}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-einwilligung]');if(!t)return;var a=t.dataset.einwilligung;if(a==='zeigen'){b.hidden=false;b.querySelector('button').focus();return}var vorher=w;merke(a);b.hidden=true;if(a==='ja')lade();else{raeume();if(vorher==='ja')location.reload()}});
w=lies();if(w==='ja')lade();else if(!w)b.hidden=false})()`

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
          <nav aria-label="Rechtliches"><ul>{FUSS.map(([p, n]) => <li key={p}><L zu={p}>{n}</L></li>)}{GTM_ID && <li><button type="button" className="textknopf" data-einwilligung="zeigen">Cookie-Einstellungen</button></li>}</ul></nav>
        </div></footer>
        {GTM_ID && (
          <section id="einwilligung" className="einwilligung" aria-label="Cookie-Einstellungen" data-nosnippet="" hidden suppressHydrationWarning>
            <p>Dürfen wir mit Google-Diensten messen, wie die Seite genutzt wird? Dabei werden Cookies gesetzt und Daten an Google übertragen. Alles funktioniert auch ohne. Mehr dazu in der <L zu="/datenschutz/">Datenschutzerklärung</L>.</p>
            <div><button type="button" data-einwilligung="nein">Ablehnen</button><button type="button" data-einwilligung="ja">Zustimmen</button></div>
          </section>
        )}
        <script dangerouslySetInnerHTML={{ __html: SKRIPT }} />
        {GTM_ID && <script dangerouslySetInnerHTML={{ __html: EINWILLIGUNG }} />}
      </body>
    </html>
  )
}
