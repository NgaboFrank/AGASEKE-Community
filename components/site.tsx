'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createContext, useContext, useEffect, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { phases, programs, organization, navTranslations, keyTranslations } from './site-data'
import type { Program } from './site-data'

type Language = 'en' | 'rw' | 'fr'
type Copy = typeof keyTranslations.en
const LanguageContext = createContext<Language>('en')
const translations: Record<string, [string,string]> = {"OUR WORK":["NOS ACTIONS","IBIKORWA BYACU"],"Illustrative image":["Image illustrative","Ifoto y'icyitegererezo"],"A stronger whole, woven strand by strand.":["Plus forts ensemble, fil après fil.","Turushaho gukomera iyo dufatanyije."],"A SHARED FUTURE":["UN AVENIR COMMUN","EJO HAZAZA DUHURIYEHO"],"ABOUT AGASEKE COMMUNITY":["À PROPOS D’AGASEKE COMMUNITY","IBYEREKEYE AGASEKE COMMUNITY"],"A shared commitment to care, dignity and belonging.":["Un engagement commun pour les soins, la dignité et l’inclusion.","Twiyemeje kwita ku bantu, kubaha agaciro no kudaheza."],"OUR BEGINNING":["NOS DÉBUTS","INTANGIRIRO YACU"],"OUR VISION":["NOTRE VISION","ICYEREKEZO CYACU"],"OUR MISSION":["NOTRE MISSION","INTEGO YACU"],"OUR VALUES":["NOS VALEURS","INDANGAGACIRO ZACU"],"FAITH & SERVICE":["FOI ET SERVICE","UKWIZERA NO GUKORERA ABANDI"],"OUR PROGRAMMES":["NOS PROGRAMMES","GAHUNDA ZACU"],"GALLERY":["GALERIE","AMAFOTO"],"Small moments. Shared strength.":["Petits moments, force collective.","Ibihe bito, imbaraga dusangiye."],"CONTACT":["CONTACT","TWANDIKIRE"],"Let’s build a more connected response.":["Construisons une réponse plus solidaire.","Dufatanye gufasha umuryango."],"HEADQUARTERS":["SIÈGE","ICYICARO"],"Your name":["Votre nom","Amazina yawe"],"Email address":["Adresse e-mail","Imeyili"],"Message":["Message","Ubutumwa"],"Partnership":["Partenariat","Ubufatanye"],"Volunteering":["Bénévolat","Ubwitange"],"General enquiry":["Demande générale","Ikibazo rusange"],"SUPPORT OUR MISSION":["SOUTENEZ NOTRE MISSION","SHYIGIKIRA INTEGO YACU"],"EXPLORE":["EXPLORER","MENYA BYINSHI"],"CONNECT":["CONTACT","TWANDIKIRE"],"Registration status":["Statut d’enregistrement","Imiterere y’iyandikwa"],"Illustrative image · not a programme photograph":["Image illustrative, non issue d’un programme","Ifoto y’icyitegererezo, si iy’igikorwa cya gahunda"]}
function Tr({ children }: { children: string }) { const lang = useContext(LanguageContext); return <>{lang === 'en' ? children : translations[children]?.[lang === 'fr' ? 0 : 1] ?? children}</> }
function useTranslate() { const lang = useContext(LanguageContext); return (value: string) => lang === 'en' ? value : translations[value]?.[lang === 'fr' ? 0 : 1] ?? value }


const links = [
  ['/', 'home'], ['/about', 'about'], ['/programs', 'programs'], ['/gallery', 'gallery'], ['/contact', 'contact'],
] as const

function getSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem('agaseke-language')
  return saved === 'rw' || saved === 'fr' ? saved : 'en'
}

export function Site() {
  const pathname = usePathname()
  const language: Language = 'en'
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const t = keyTranslations[language] as Copy
  const nav = navTranslations[language]

  // English only for now.
  useEffect(() => { document.documentElement.lang = language }, [language])
  useEffect(() => { setMenuOpen(false); setFormMessage('') }, [pathname])
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('mobile-menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])



  const slug = pathname.split('/').filter(Boolean).at(-1) ?? ''
  const programSlug = slug === 'financial-protection' ? 'mental-health-care' : slug === 'youth-protection' ? 'rehabilitation-livelihoods' : slug
  const program = pathname.startsWith('/programs/') ? programs.find((item) => item.slug === programSlug) : undefined

  return (
    <LanguageContext.Provider value={language}><div className="site" lang={language}><style>{` .site main h1,.site main h2{letter-spacing:-.045em} .site main h1 .ag-editorial-accent,.site main h2 .ag-editorial-accent,.site main .ag-about-intro h1 em{font-family:Georgia,serif;font-style:italic;font-weight:400;color:#07543f} .site main .home-hero h1 .ag-editorial-accent{color:#e9c66d} .site main .page-hero h1 .ag-editorial-accent,.site main .intro-copy h2 .ag-editorial-accent,.site main .content-section h2 .ag-editorial-accent,.site main .section-heading-row h2 .ag-editorial-accent,.site main .contact-grid h2 .ag-editorial-accent,.site main .not-found h1 .ag-editorial-accent{color:#07543f} .site main h1{font-weight:650} `}</style>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="AGASEKE Community home" onClick={() => setMenuOpen(false)}>
          <Image src="/agaseke-logo-source.png" alt="AGASEKE Community — Together We Heal, Grow and Belong" width={68} height={68} priority />
          <span className="brand-caption"><strong>AGASEKE</strong><span>COMMUNITY</span></span>
        </Link>
        <div className="mobile-header-actions">
          <Link href="/donate" className="mobile-header-donate button button-gold" onClick={() => setMenuOpen(false)}>{nav.donate}<ArrowUpRight aria-hidden="true" /></Link>
          <button id="mobile-menu-toggle" type="button" className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
        </div>
        <nav id="main-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
          {links.map(([href, key]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={pathname === href ? 'page' : undefined} className={pathname === href || (href === '/programs' && pathname.startsWith('/programs')) ? 'nav-link active' : 'nav-link'}>{key === 'programs' ? (language === 'fr' ? 'Nos actions' : language === 'rw' ? 'Ibikorwa byacu' : 'Program') : nav[key]}</Link>)}
          
          <Link href="/donate" className="button button-small button-gold" onClick={() => setMenuOpen(false)}>{nav.donate}<ArrowUpRight aria-hidden="true" /></Link>
        </nav>
      </header>

      {pathname === '/' && <HomePage t={t} language={language} />}
      {pathname === '/about' && <AboutPage t={t} language={language} />}
      {pathname === '/programs' && <ProgramsPage t={t} />}
      {program && <ProgramPage program={program} t={t} />}
      {pathname === '/impact' && <ImpactPage t={t} />}
      {pathname === '/strategic-plan' && <StrategyPage t={t} />}
      {pathname === '/resources' && <ResourcesPage t={t} />}
      {pathname === '/gallery' && <GalleryPage />}
      {pathname === '/get-involved' && <InvolvedPage t={t} />}
      {pathname === '/contact' && <ContactPage t={t} email={email} setEmail={setEmail} formMessage={formMessage} setFormMessage={setFormMessage} />}
      {pathname === '/donate' && <DonatePage t={t} />}
      {pathname === '/admin' && <AdminPage t={t} />}
      {!['/', '/about', '/programs', '/impact', '/strategic-plan', '/resources', '/gallery', '/get-involved', '/contact', '/donate', '/admin'].includes(pathname) && !program && <NotFound />}

      <Footer nav={nav} t={t} />
    </div></LanguageContext.Provider>
  )
}

function EditorialTitle({text}: {text:string}) {
  const words = text.trim().split(/\s+/)
  const count = words.length <= 2 ? 1 : Math.min(4,Math.max(1,Math.ceil(words.length/3)))
  return <>{words.slice(0,-count).join(' ')}{words.length>count?' ':''}<em className="ag-editorial-accent">{words.slice(-count).join(' ')}</em></>
}

function HomePage({ t, language }: { t: Copy; language: Language }) {
  return <main className="simple-home">
    <section className="home-hero">
      <Image src="/community-gathering-real.webp" alt="AGASEKE Community group photograph" fill priority sizes="100vw" className="hero-photo" style={{objectPosition:'center 40%'}} />
      <div className="hero-wash" />
      <div className="hero-content page-width"><span className="eyebrow light">{t.kicker}</span><h1><EditorialTitle text={t.headline}/></h1><p>{t.intro}</p><div className="hero-actions"><Link href="/donate" className="button button-gold">{t.support}<ArrowUpRight aria-hidden="true" /></Link><Link href="/programs" className="button button-outline-light">{t.discover}<ArrowRight aria-hidden="true" /></Link></div></div>
      
    </section>

    <AboutIntro />

    <section className="programs-section ag-program-preview">
      <style>{`
        .ag-program-preview{padding:clamp(44px,5vw,72px) 0}
        .ag-program-preview .section-heading-row{margin-bottom:32px}
        .ag-program-preview .section-heading-row h2{font-size:clamp(30px,3.7vw,48px)}
        .ag-program-preview-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(12px,2vw,28px);align-items:start}
        .ag-program-preview-link{display:flex;flex-direction:column;align-items:center;gap:17px;text-align:center;color:#07543f;text-decoration:none;min-width:0;padding:8px 4px;outline-offset:5px}
        .ag-program-preview-picture{position:relative;width:min(100%,152px);aspect-ratio:1;background:#07543f;border-radius:46% 54% 50% 50% / 52% 47% 53% 48%;transition:transform .22s ease;overflow:hidden}
        .ag-program-preview-picture img{position:absolute!important;inset:9px!important;width:calc(100% - 18px)!important;height:calc(100% - 18px)!important;border:3px solid #d9ae43;border-radius:50%;object-fit:cover}
        .ag-program-preview-link:nth-child(2) .ag-program-preview-picture{background:#8caa8b;border-radius:55% 45% 46% 54% / 47% 52% 48% 53%}
        .ag-program-preview-link:nth-child(3) .ag-program-preview-picture{background:#bc9340;border-radius:49% 51% 58% 42% / 53% 41% 59% 47%}
        .ag-program-preview-link:nth-child(4) .ag-program-preview-picture{background:#326c57;border-radius:57% 43% 48% 52% / 42% 55% 45% 58%}
        .ag-program-preview-link:nth-child(5) .ag-program-preview-picture{background:#b2b99a;border-radius:43% 57% 53% 47% / 54% 43% 57% 46%}
        .ag-program-preview-link span{font-size:13px;font-weight:750;letter-spacing:.055em;text-transform:uppercase;line-height:1.45;max-width:200px}
        .ag-program-preview-link:hover .ag-program-preview-picture{transform:translateY(-4px)}
        .ag-program-preview-link:hover span{text-decoration:underline;text-underline-offset:4px}
        @media(max-width:760px){.ag-program-preview-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 16px}.ag-program-preview-picture{width:min(100%,126px)}}
        @media(max-width:440px){.ag-program-preview-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ag-program-preview-link:last-child{grid-column:1/-1;justify-self:center;width:50%}.ag-program-preview-link span{font-size:11px}.ag-program-preview-picture{width:min(100%,116px)}}
        @media(prefers-reduced-motion:reduce){.ag-program-preview-picture{transition:none}}
      `}</style>
      <div className="page-width">
        <div className="section-heading-row"><div><h2><EditorialTitle text={t.programsTitle}/></h2><p className="section-intro">{t.programsIntro}</p></div><Link href="/programs" className="text-link desktop-link">{t.discover}<ArrowRight aria-hidden="true" /></Link></div>
        <div className="ag-program-preview-grid">
          {programs.map((item,index)=><Link key={item.slug} href={`/programs/${item.slug}`} className="ag-program-preview-link" aria-label={item.title}>
            <div className="ag-program-preview-picture"><Image src={item.image} alt="" fill sizes="152px" /></div>
            <span>{['Mental health care','Family support','Awareness & inclusion','Education & livelihoods','Community partnerships'][index] || item.title}</span>
          </Link>)}
        </div>
      </div>
    </section>


    <section className="section-space page-width" style={{display:'grid',gap:20}}>
      <div style={{maxWidth:720}}>
        <span className="eyebrow">{organization.meeting.date} · {organization.meeting.location}</span>
        <h2><EditorialTitle text={organization.meeting.title}/></h2>
        <p className="section-intro">{organization.meeting.summary}</p>
        <Link href="/impact" className="text-link">Read the community update<ArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
    <HomeImpact />
  </main>
}

function HomeImpact() {
  return <section className="ag-home-impact" aria-labelledby="ag-home-impact-title">
    <style>{`
      .ag-home-impact{background:#fff;padding:clamp(46px,6vw,84px) 0;color:#202820}
      .ag-home-impact .ag-impact-intro{display:grid;grid-template-columns:minmax(120px,1fr) minmax(0,2.4fr) minmax(120px,1fr);align-items:center;gap:24px;max-width:1100px;margin:0 auto 34px}
      .ag-home-impact .ag-impact-heading{text-align:center}
      .ag-home-impact .ag-impact-heading h2{font-family:'Playfair Display',Georgia,serif;font-size:clamp(38px,5vw,66px);line-height:1.08;margin:0 0 14px;color:#07543f}
      .site main .ag-home-impact .ag-impact-heading h2 .ag-editorial-accent{color:#8a651b}
      .ag-home-impact .ag-impact-heading p{font-size:15px;color:#526158;margin:0 auto;max-width:410px;line-height:1.6}
      .ag-home-impact .ag-impact-photo{position:relative;aspect-ratio:1;width:min(100%,164px);margin:auto;border-radius:48% 52% 43% 57% / 51% 46% 54% 49%;overflow:hidden;background:#caa34e;transform:rotate(-6deg)}
      .ag-home-impact .ag-impact-photo:last-child{width:min(100%,135px);border-radius:57% 43% 54% 46% / 43% 57% 43% 57%;background:#789c82;transform:rotate(8deg)}
      .ag-home-impact .ag-impact-photo img{inset:9px!important;width:calc(100% - 18px)!important;height:calc(100% - 18px)!important;border-radius:50%;object-fit:cover;transform:rotate(6deg)}
      .ag-home-impact .ag-impact-photo:last-child img{transform:rotate(-8deg)}
      .ag-home-impact .ag-impact-panel{max-width:980px;margin:auto;background:#07543f;border-radius:26px;padding:clamp(24px,4vw,42px);display:grid;grid-template-columns:1.12fr .88fr;gap:clamp(25px,4vw,52px);align-items:center;color:#fff}
      .ag-home-impact .ag-impact-message h3{font-family:'Playfair Display',Georgia,serif;color:#fff;font-weight:500;font-size:clamp(26px,3vw,40px);line-height:1.16;margin:0 0 16px}
      .ag-home-impact .ag-impact-message h3 em{font-weight:400;color:#e9c66d}
      .ag-home-impact .ag-impact-message p{color:#e3eee7;font-size:15px;line-height:1.7;margin:0;max-width:440px}
      .ag-home-impact .ag-impact-actions{width:100%;max-width:310px;justify-self:end;display:grid;gap:8px;padding:0;background:transparent}
      .ag-home-impact .ag-impact-actions a{display:flex;justify-content:space-between;align-items:center;gap:14px;border:0;border-radius:7px;padding:10px 16px;min-height:44px;text-decoration:none;color:#fff;font-weight:650;font-size:14px;transition:background .18s,color .18s}
      .ag-home-impact .ag-impact-actions a:last-child{background:#e9c66d;color:#07543f;margin-top:4px;font-weight:750}
      .ag-home-impact .ag-impact-actions a:hover{background:#ffffff16;color:white}.ag-home-impact .ag-impact-actions a:last-child:hover{background:#f4d78a;color:#07543f}
      .ag-home-impact .ag-impact-actions a:focus-visible{outline:3px solid #bc9340;outline-offset:3px}
      .ag-home-impact .ag-impact-actions svg{width:17px;height:17px;flex:none}
      @media(max-width:700px){.ag-home-impact .ag-impact-intro{grid-template-columns:1fr 1fr;gap:14px;margin-bottom:26px}.ag-home-impact .ag-impact-heading{grid-column:1/-1;grid-row:1}.ag-home-impact .ag-impact-photo,.ag-home-impact .ag-impact-photo:last-child{width:98px}.ag-home-impact .ag-impact-panel{grid-template-columns:1fr;gap:24px;border-radius:18px}.ag-home-impact .ag-impact-message{text-align:center}.ag-home-impact .ag-impact-message p{margin:auto}.ag-home-impact .ag-impact-actions{justify-self:center;max-width:340px}}
      @media(prefers-reduced-motion:reduce){.ag-home-impact .ag-impact-actions a{transition:none}}
    `}</style>
    <div className="page-width">
      <div className="ag-impact-intro">
        <div className="ag-impact-photo"><Image src="/community-gathering.png" alt="" fill sizes="164px"/></div>
        <div className="ag-impact-heading">
          <h2 id="ag-home-impact-title">Make an <em className="ag-editorial-accent">impact.</em></h2>
          <p>Help build a community where everyone can heal, grow and belong.</p>
        </div>
        <div className="ag-impact-photo"><Image src="/community-support.png" alt="" fill sizes="135px"/></div>
      </div>
      <div className="ag-impact-panel">
        <div className="ag-impact-message">
          <h3>Better mental health starts <em>with all of us.</em></h3>
          <p>Your involvement can help expand access to mental healthcare, strengthen families and create opportunities for vulnerable people in Rwanda.</p>
        </div>
        <div className="ag-impact-actions" aria-label="Ways to make an impact">
          <Link href="/impact">Our impact<ArrowRight aria-hidden="true"/></Link>
          <a href="/get-involved#ways-to-help">Get involved<ArrowRight aria-hidden="true"/></a>
          <Link href="/donate">Donate<ArrowUpRight aria-hidden="true"/></Link>
        </div>
      </div>
    </div>
  </section>
}

function NewsletterSection({ t }: { t: Copy }) {
  const [submitted, setSubmitted] = useState(false)
  return <section className="newsletter section-space page-width"><div><span className="eyebrow">STAY CONNECTED</span><h2>Occasional notes from our work.</h2><p>{t.subscribe} {t.formNotice}</p></div><form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><label htmlFor="newsletter-email"><Tr>Email address</Tr></label><input id="newsletter-email" type="email" autoComplete="email" required placeholder="you@example.org" /><label className="consent-check"><input type="checkbox" required /><span>I agree to receive occasional organizational updates. I can withdraw my consent at any time.</span></label><button className="button button-outline-dark" type="submit">Preview sign-up<ArrowRight aria-hidden="true" /></button>{submitted && <p className="form-feedback" role="status">{t.formNotice}</p>}</form></section>
}

function ProgramCard({ program, index, readMore }: { program: Program; index: number; readMore: string }) {
  return <Link href={`/programs/${program.slug}`} className="program-card"><div className="program-card-image"><Image src={program.image} alt={program.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="cover-image" /><span className="program-index">0{index + 1}</span></div><div className="program-card-copy"><h3>{program.title}</h3><p>{program.summary}</p><span className="text-link">{readMore}<ArrowRight aria-hidden="true" /></span></div></Link>
}

function AboutIntro({ showPhotos = true }: { showPhotos?: boolean }) {
  const [progress, setProgress] = useState(0)
  return (
    <section className="ag-about-intro">
      <style>{`
        .ag-about-intro{background:#fff;color:#202820;padding:clamp(64px,9vw,120px) 0 64px;text-align:center}
        .ag-about-intro .ag-about-label{display:inline-flex;align-items:center;gap:8px;border:1px solid #dfe7e1;border-radius:999px;padding:7px 14px;font-size:12px;color:#07543f}
        .ag-about-label i{width:7px;height:7px;background:#e9c66d;border-radius:50%}
        .ag-about-intro h1{font-family:inherit;font-size:clamp(36px,6vw,76px);font-weight:500;letter-spacing:-.045em;line-height:1.1;color:#202820;margin:28px 0}
        .ag-about-intro h1 em{font-family:Georgia,serif;font-weight:400;color:#07543f}
        .ag-about-intro .ag-about-copy{max-width:940px;margin:0 auto;color:#33483d;font-size:clamp(19px,2.8vw,32px);line-height:1.5;letter-spacing:-.025em}
        .ag-about-word{color:#33483d;transition:opacity .24s ease;}
        @media(prefers-reduced-motion:reduce),(hover:none){.ag-about-word{opacity:1!important;transition:none}}
        .ag-about-photos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:64px}
        .ag-about-photo{position:relative;aspect-ratio:4/3;border:1px solid #dfe7e1;border-radius:24px;overflow:hidden;background:#f5f7f5}
        .ag-about-photo img{object-fit:cover}
        .ag-about-intro .ag-about-caption{font-size:12px;color:#526158;margin-top:14px}
        @supports(animation-timeline:view()){ @media(prefers-reduced-motion:no-preference){.ag-about-photo{animation:ag-about-reveal linear both;animation-timeline:view();animation-range:entry 0% entry 90%}}}
        @keyframes ag-about-reveal{from{opacity:.25;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        @media(max-width:600px){.ag-about-photos{grid-template-columns:1fr;gap:12px;margin-top:36px}.ag-about-photo{aspect-ratio:16/9}}
      `}</style>
      <div className="page-width">
        <span className="ag-about-label"><i aria-hidden="true"/>Who we are</span>
        <h1>About <em>Agaseke Community</em></h1>
        <p className="ag-about-copy" onPointerLeave={()=>setProgress(0)}>{organization.about.split(' ').map((word,index,words)=><span key={index} className="ag-about-word" onPointerEnter={()=>setProgress(index+1)} style={{opacity:Math.max(.75,Math.min(1,(progress-index)*.25+.75))}}>{word}{index<words.length-1?' ':''}</span>)}</p>
        {showPhotos && <div className="ag-about-photos" role="region" aria-label="Community photographs" tabIndex={0}>{[{src:'/community-team-moment.webp',alt:'AGASEKE Community members gathering outdoors'},{src:'/community-gathering-real.webp',alt:'AGASEKE Community group photograph'},{src:'/community-support.png',alt:'Community support illustration'}].map(photo=><div className="ag-about-photo" key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width:600px) 90vw, 33vw"/></div>)}</div>}
        
      </div>
    </section>
  )
}

function AboutPage({ t, language }: { t: Copy; language: Language }) {
  return <main className="ag-about-full">
    <AboutIntro showPhotos={false} />


    <section className="vision-section"><div className="page-width vision-grid"><div><span className="eyebrow light"><Tr>OUR VISION</Tr></span><h2>{organization.vision}</h2></div><div><span className="eyebrow light"><Tr>OUR MISSION</Tr></span><p>{organization.mission}</p></div></div></section>


    <div id="registration" className="page-width" style={{padding:"20px 0",fontSize:13}}><p>{t.proposalStatus}</p></div>
    
  <LeadershipChart />
  </main>
}

function LeadershipChart() {
  const board: Array<[string, string, string?]> = [
    ['Fr Gratien Kwihangana','Chair'],
    ['Olivier Niyonshuti Mizero','Vice Chair','/team-olivier-niyonshuti-mizero.webp'],
    ['Pacifique Nshimiyumukiza','Treasurer'],
  ]
  const directors: Array<[string, string, string?]> = [
    ['Nicole Mpabuka HUMURA','Director of Finance and Administration','/team-nicole-mpabuka-humura.webp'],
    ['Benoit Ndagijimana','Director of Mental Health Programmes','/team-benoit-ndagijimana.webp'],
    ['Patrick Heri','Director of Creativity and Communication','/team-patrick-heri.webp'],
    ['Blaise HABINEZA','Director of Community Outreach and Engagement','/team-blaise-habineza.webp'],
    ['Alice NIYONSENGA','Director of Fundraising and Partnership','/team-alice-niyonsenga.webp'],
    ['Frank Ngabo','Director of Information and Technology','/team-frank-ngabo.webp'],
  ]
  const initials = (name: string) => name.replace(/^(?:Dr\.?|Fr\.?)\s+/,'').split(' ').slice(0,2).map(s=>s[0]).join('')
  const directorGeneral: [string, string, string?] = ['Bernard Iradukunda Habineza','Director General','/team-bernard-iradukunda-habineza.webp']
  const renderPerson = ([name,role,photo]: [string,string,string?]) => <article className="leadership-person" key={name}>
    <div className="leadership-photo-frame">{photo?<Image src={photo} alt="" fill sizes="(max-width:700px) 48vw, (max-width:760px) 42vw, 310px" className="leadership-portrait"/>:<span className="leadership-monogram" aria-hidden="true">{initials(name)}</span>}</div>
    <div className="leadership-person-copy"><h3>{name}</h3><p>{role}</p></div>
  </article>
  return <section className="leadership-section" aria-labelledby="leadership-title">
    <style>{`
      .leadership-section{background:#fff;padding:clamp(48px,7vw,96px) 0;color:#202820}
      .leadership-section>.page-width{max-width:1000px}
      .leadership-heading{text-align:center;margin:0 auto 40px;max-width:680px}
      .leadership-heading h2{font-size:clamp(30px,4vw,48px);line-height:1.15;margin:0 0 12px}
      .leadership-heading p{font-size:15px;color:#526158}
      .leadership-group-heading{font-size:20px;font-weight:600;color:#07543f;text-align:center;margin:0 0 22px}
      .leadership-founder{width:min(100%,320px);margin:auto}
      .leadership-photo-frame{position:relative;aspect-ratio:1 / 1;display:grid;place-items:center;overflow:hidden;border-radius:14px;background:#eef3ee}
      .leadership-portrait{object-fit:cover;object-position:center 32%}
      .leadership-monogram{display:grid;place-items:center;width:clamp(72px,9vw,104px);aspect-ratio:1;border-radius:50%;background:#e8d4a0;color:#07543f;font-size:clamp(24px,3vw,32px);font-weight:650}
      .leadership-connector{height:32px;width:1px;background:#c5d2c9;margin:auto}
      .leadership-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;border-top:1px solid #dfe7e1;padding-top:24px}
      .leadership-grid-board{border-top:0;padding-top:0}
      .leadership-person{min-width:0;background:#fff;border:1px solid #e2e7df;border-radius:20px;padding:11px;text-align:left;transition:transform .2s,border-color .2s;display:flex;flex-direction:column;height:100%}
      .leadership-person:hover{transform:translateY(-2px);border-color:#bca15a}
      .leadership-person-copy{padding:15px 9px 12px;flex:1}
      .leadership-person h3{font-family:inherit;font-size:17px;line-height:1.35;margin:0 0 6px;color:#07543f;font-weight:700;overflow-wrap:anywhere}
      .leadership-person p{font-size:14px;line-height:1.55;color:#526158;margin:0}
      .leadership-note{text-align:center;color:#526158;font-size:13px;margin-top:24px}
      @media(max-width:760px){.leadership-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.leadership-person{padding:9px}.leadership-person-copy{padding:12px 6px 9px}.leadership-person h3{font-size:16px}}
      @media(max-width:520px){.leadership-grid{grid-template-columns:1fr;max-width:340px;margin:auto}.leadership-founder{max-width:340px;width:100%}}
      @media(prefers-reduced-motion:reduce){.leadership-person{transition:none}.leadership-person:hover{transform:none}}
    `}</style>
    <div className="page-width"><div className="leadership-heading"><h2 id="leadership-title">Leadership &amp; Management</h2><p>Board of Directors and Executive Management</p></div>
    <section aria-labelledby="board-heading" style={{marginBottom:36}}>
      <h3 id="board-heading" className="leadership-group-heading">Board of Directors</h3>
      <div className="leadership-grid leadership-grid-board">{board.map(renderPerson)}</div>
    </section>
    <h3 className="leadership-group-heading">Executive Management</h3>
    <div className="leadership-founder">{renderPerson(directorGeneral)}</div>
    <div className="leadership-connector" aria-hidden="true"/>
    <div className="leadership-grid">{directors.map(renderPerson)}</div>
    <p className="leadership-note">All departmental directors report to the Director General.</p></div>
  </section>
}

function ProgramsPage({ t }: { t: Copy }) {
  return <main className="ag-program-timeline">
    <style>{`
      .ag-program-timeline{background:#fff;color:#202820;padding:80px 0}
      .ag-program-timeline .ag-program-head{text-align:center;max-width:940px;margin:0 auto 90px}
      .ag-program-head .ag-program-label{display:inline-flex;align-items:center;gap:8px;border:1px solid #dfe7e1;border-radius:999px;padding:7px 15px;font-size:12px;color:#07543f}
      .ag-program-label:before{content:'';width:7px;height:7px;background:#e9c66d;border-radius:50%}
      .ag-program-timeline .ag-program-head h1{font-family:inherit;font-size:clamp(38px,6vw,80px);line-height:1.08;letter-spacing:-.045em;color:#202820;font-weight:650;margin:30px 0}
      .ag-program-head h1 em{font-family:Georgia,serif;color:#07543f;font-weight:400}
      .ag-program-head p{max-width:660px;margin:auto;color:#526158;font-size:17px;line-height:1.65}
      .ag-program-track{position:relative;max-width:1080px;margin:auto;display:grid;gap:54px}
      .ag-program-track:before,.ag-program-track:after{content:'';position:absolute;left:50%;top:0;bottom:0;width:2px;background:#dfe7e1;transform:translateX(-50%)}
      .ag-program-track:after{background:#e9c66d;transform:translateX(-50%) scaleY(1);transform-origin:top}
      .ag-program-step{position:relative;width:calc(50% - 30px);border:1px solid #dfe7e1;border-radius:24px;background:#fff;padding:30px;z-index:1}
      .ag-program-step:nth-child(even){justify-self:end}
      .ag-program-step:after{content:'';position:absolute;right:-38px;top:32px;width:16px;height:16px;border-radius:50%;background:#e9c66d;box-shadow:0 0 18px #e9c66d55}
      .ag-program-step:nth-child(even):after{right:auto;left:-38px}
      .ag-program-number{display:inline-grid;place-items:center;background:#f7eed7;color:#7b5915;border-radius:10px;width:42px;height:42px;font-size:15px;font-weight:600;margin-bottom:18px}
      .ag-program-timeline .ag-program-step h2{font-family:inherit;font-size:24px;line-height:1.25;color:#07543f;margin:0 0 14px}
      .ag-program-step p,.ag-program-step li{color:#526158;font-size:15px;line-height:1.65}
      .ag-program-step details{margin-top:18px}
      .ag-program-step summary{cursor:pointer;color:#07543f;font-size:14px;font-weight:600}
      .ag-program-step h3{font-family:inherit;color:#202820;font-size:15px;margin:18px 0 8px}
      .ag-program-step ul{list-style:disc;padding-left:20px}
      .ag-program-step li{margin-bottom:5px}
      .ag-program-timeline .ag-program-end{max-width:1000px;margin:80px auto 0;text-align:center;border-radius:24px;background:#142e25;padding:48px 24px}
      .ag-program-end h2{font-family:inherit;color:white;font-size:clamp(28px,4vw,48px);margin-bottom:14px}
      .site main .ag-program-end h2 .ag-editorial-accent{color:#e9c66d}
      .ag-program-end p{color:#c0d0c7;max-width:650px;margin:0 auto 24px}
      @supports(animation-timeline:view()){ @media(prefers-reduced-motion:no-preference){.ag-program-track:after{animation:ag-track-fill linear both;animation-timeline:view();animation-range:entry 0% exit 100%}.ag-program-step{animation:ag-step-in linear both;animation-timeline:view();animation-range:entry 0% entry 80%}}}
      @keyframes ag-track-fill{from{transform:translateX(-50%) scaleY(0)}to{transform:translateX(-50%) scaleY(1)}}
      @keyframes ag-step-in{from{opacity:.35;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
      @media(max-width:700px){.ag-program-timeline{padding:48px 0}.ag-program-timeline .ag-program-head{margin-bottom:48px}.ag-program-track{gap:24px;padding-left:28px}.ag-program-track:before,.ag-program-track:after{left:8px}.ag-program-step{width:100%;padding:22px}.ag-program-step:after,.ag-program-step:nth-child(even):after{left:-28px;right:auto;width:14px;height:14px}.ag-program-timeline .ag-program-end{margin-top:48px}}
    `}</style>
    <div className="page-width">
      <header className="ag-program-head"><h1>Our <em>Programmes</em></h1><p>Five complementary priorities guided by the needs of individuals and families affected by mental health challenges in Rwanda.</p></header>
      <div className="ag-program-track">{programs.map((item,index)=><article className="ag-program-step" key={item.slug} id={item.slug}>
        <span className="ag-program-number">{String(index+1).padStart(2,'0')}</span><h2>{item.title}</h2><p>{item.overview}</p>
        <details><summary>Explore this programme</summary><h3>Objectives</h3><ul>{item.objectives.map(value=><li key={value}>{value}</li>)}</ul><h3>Key activities</h3><ul>{item.activities.map(value=><li key={value}>{value}</li>)}</ul><h3>Who we aim to support</h3><p>{item.beneficiaries}</p><h3>Expected outcome</h3><p>{item.outcome}</p></details>
      </article>)}</div>
      <section className="ag-program-end"><h2><EditorialTitle text="Together, we can make a difference."/></h2><p>Help expand access to mental healthcare, family support, education and sustainable livelihoods.</p><Link href="/contact" className="button button-gold">Contact us<ArrowRight /></Link><p style={{fontSize:13,marginTop:24,marginBottom:0}}>{t.clinicalNotice}</p></section>
    </div>
  </main>
}

function ProgramPage({ program, t }: { program: Program; t: Copy }) {
  return <main><PageHero eyebrow="OUR PROGRAMMES / PROGRAMME DETAIL" title={program.title} description={program.summary} image={program.image} alt={program.imageAlt} /><section className="clinical-notice page-width"><strong>Clinical boundaries:</strong> {t.clinicalNotice}</section><section className="detail-layout section-space page-width"><aside className="detail-aside"><span className="eyebrow">IN THIS PROGRAMME</span><a href="#overview">{t.overview}</a><a href="#challenges">{t.challenges}</a><a href="#activities">{t.activities}</a><Link href="/resources">{t.resources}</Link></aside><div className="detail-body"><section id="overview"><span className="eyebrow">01 — {t.overview}</span><h2>{program.title}</h2><p>{program.overview}</p></section><section id="challenges"><span className="eyebrow">02 — {t.challenges}</span><ul className="editorial-list">{program.challenges.map((item) => <li key={item}>{item}</li>)}</ul></section><section><span className="eyebrow">03 — {t.objectives}</span><ul className="editorial-list">{program.objectives.map((item) => <li key={item}>{item}</li>)}</ul></section><section id="activities"><span className="eyebrow">04 — {t.activities}</span><ul className="editorial-list">{program.activities.map((item) => <li key={item}>{item}</li>)}</ul></section><section><span className="eyebrow">05 — {t.beneficiaries}</span><p>{program.beneficiaries}</p><span className="eyebrow">{t.outcomes}</span><p>{program.outcome}</p></section><section className="detail-actions"><Link href="/donate" className="button button-green">{t.supportProgram}<ArrowUpRight /></Link><Link href="/contact" className="text-link">{t.enquiry}<ArrowRight /></Link></section></div></section></main>
}

function ImpactPage({ t }: { t: Copy }) {
  const meeting = organization.meeting
  return <main>
    <section className="section-space page-width" style={{maxWidth:980}}>
      <span className="eyebrow">{meeting.date} · {meeting.location}</span>
      <h1><EditorialTitle text={meeting.title}/></h1>
      <p className="section-intro">{meeting.summary}</p>
      <p>We introduced our mission, listened to families and identified priorities for future programmes alongside local leadership.</p>
    </section>
    <section className="section-space page-width">
      <div className="section-heading-row"><h2><EditorialTitle text="What families told us"/></h2></div>
      <div className="accountability-grid">{meeting.priorities.map(item=><article key={item.title} style={{padding:'24px 0'}}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
    </section>
    <section className="section-space page-width content-columns">
      <div><h2><EditorialTitle text="Our next steps"/></h2></div>
      <div><p>{meeting.nextSteps}</p><p>These are proposed interventions, not services already delivered.</p><Link href="/programs" className="text-link">Explore our programmes<ArrowRight /></Link></div>
    </section>
    <FinalCta t={t}/>
  </main>
}

function StrategyPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="STRATEGIC PLAN · 2027–2031" title="A five-year path toward care, protection and opportunity." description="A proposed roadmap that grows progressively with local needs, legal approval, funding and partner capacity." image="/agaseke-weaving.png" alt="Woven basket detail representing a shared long-term vision" /><section className="section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">FIVE IMPLEMENTATION PHASES</span><h2>Progress, woven over time.</h2></div><span className="status-tag">PROPOSED PLAN</span></div><PhaseList /></section><section className="budget-band"><div className="page-width budget-grid"><div><span className="eyebrow light">PROPOSED FIVE-YEAR BUDGET</span><strong className="budget-amount">$847,458</strong><span className="status-tag status-light">INDICATIVE · SUBJECT TO VALIDATION</span></div><div><h2>Transparent planning. Careful stewardship.</h2><p>The proposed ceiling remains subject to needs assessment, local costing, approval and reconciliation. The source document identifies a listed-allocation subtotal of $800,779 and a $46,679 balance requiring final allocation and reconciliation.</p><p>Annual ceilings, fund availability and partner agreements must be confirmed before commitments are made.</p><Link href="/contact" className="text-link text-link-light">Discuss the proposed plan<ArrowRight /></Link></div></div></section><section className="section-space page-width content-columns"><div><span className="eyebrow">DOWNLOAD</span><h2>Approved public plan</h2></div><div><p>A public download will appear when an approved version of the strategic plan is uploaded. The source document is an organizational planning summary and is not represented here as an approved public plan.</p><span className="button button-disabled" aria-disabled="true">No approved download available</span></div></section></main>
}

function PhaseList() { return <div className="phase-list">{phases.map((phase, index) => <article className="phase-item" key={phase.year}><div className="phase-year">{phase.year}<span>{String(index + 1).padStart(2, '0')}</span></div><div><h3>{phase.title}</h3><p>{phase.text}</p></div><ArrowDownRight aria-hidden="true" /></article>)}</div> }

function ResourcesPage({ t }: { t: Copy }) {
  return <main><section className="section-space page-width">
    <h1><EditorialTitle text="Community updates & resources"/></h1>
    <div className="empty-resource"><span className="eyebrow">{organization.meeting.date}</span><h2>{organization.meeting.title}</h2><p>{organization.meeting.summary}</p><Link href="/impact" className="text-link">Read the community update<ArrowRight /></Link></div>
    <p>Approved reports and educational resources will be shared as they become available.</p>
  </section></main>
}

function GalleryPage() {
  const [active, setActive] = useState<number | null>(null)
  const photos = [
    {src:'/community-gathering-real.webp',title:'Community gathering',alt:'Group photograph of AGASEKE Community members and guests',finding:'Financial barriers to accessing healthcare',description:'Families reported difficulty covering medical consultations, follow-up appointments and other healthcare costs. Transport expenses also make it harder to reach healthcare facilities.'},
    {src:'/agaseke-weaving.png',title:'Culture & resilience',alt:'Illustration of traditional Agaseke basket weaving',finding:'Unemployment and economic vulnerability',description:'A lack of stable income-generating opportunities increases household financial insecurity, making it difficult to meet basic needs and support ongoing care.'},
    {src:'/community-team-moment.webp',title:'Together in community',alt:'AGASEKE Community members gathering outdoors',finding:'Educational disruption and limited opportunities',description:'Interrupted education can limit personal development and future economic independence. Families highlighted the need for accessible vocational training and alternative learning opportunities.'},
    {src:'/community-gathering.png',title:'Community & connection',alt:'Illustration of community members sharing a conversation',finding:'Social stigma, discrimination and isolation',description:'Negative perceptions and social exclusion can affect confidence, family relationships, community participation and willingness to seek care. Isolation can also weaken support for individuals and caregivers.'},
    {src:'/community-support.png',title:'Care & belonging',alt:'Illustration of community support',finding:'Limited mental health awareness and misconceptions',description:'Families described misconceptions, including beliefs that mental health conditions are caused by supernatural forces. Such misunderstandings can increase stigma and delay access to appropriate professional care.'},
  ]
  useEffect(()=>{if(active===null)return;const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setActive(null);if(e.key==='ArrowRight')setActive(i=>i===null?null:(i+1)%photos.length);if(e.key==='ArrowLeft')setActive(i=>i===null?null:(i+photos.length-1)%photos.length)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[active,photos.length])
  return <main className="ag-gallery">
    <style>{`
      .ag-gallery{background:#fff;color:#202820;padding:64px 0 88px}
      .ag-gallery h1,.ag-gallery h2{font-family:inherit;color:#202820}.ag-gallery .ag-lightbox h2{color:white}
      .ag-gallery-heading{max-width:620px;margin-bottom:56px}
      .ag-gallery-heading h1{font-size:clamp(36px,5vw,64px);line-height:1.1;margin:0 0 14px;font-weight:650}
      .ag-gallery-heading p{color:#526158;font-size:15px;line-height:1.7}
      .ag-gallery-feature{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:start;margin-bottom:64px}
      .ag-gallery-feature figure{margin:0;min-width:0}
      .ag-gallery-feature .ag-gallery-real-photo{position:relative;display:block;width:100%;aspect-ratio:4/3;border:0;border-radius:20px;overflow:hidden;cursor:zoom-in;background:#164d40}
      .ag-gallery-real-photo img{object-fit:contain}
      .ag-gallery-feature video{display:block;width:100%;aspect-ratio:4/3;border-radius:20px;background:#071d17;object-fit:contain}
      .ag-gallery-feature figcaption{padding:20px 0 0}
      .ag-gallery .ag-gallery-finding{font-family:inherit;color:#07543f;font-size:clamp(19px,2vw,24px);line-height:1.35;font-weight:600;text-align:left;margin:0 0 9px;letter-spacing:normal}
      .ag-gallery-finding-copy{color:#526158;font-size:15px;line-height:1.75;margin:0;max-width:64ch}
      .ag-gallery-feature figcaption small{display:block;color:#526158;font-size:13px;font-weight:400;margin-top:10px}
      .ag-gallery-finding-block{padding:22px 0 0}
      .ag-gallery-feature button:focus-visible,.ag-gallery-feature video:focus-visible{outline:2px solid #e9c66d;outline-offset:5px}
      .ag-gallery-themes{margin-bottom:24px}
      .ag-gallery-themes h2{font-size:26px;margin:0 0 8px}
      .ag-gallery-themes p{color:#526158;font-size:14px;margin:0}
      @media(max-width:700px){.ag-gallery-feature{grid-template-columns:1fr;gap:28px;margin-bottom:44px}.ag-gallery-feature video{aspect-ratio:16/9}}
      .ag-gallery-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:64px 7%;align-items:start}
      .ag-gallery-item:nth-child(even){margin-top:76px}
      .ag-gallery-photo{position:relative;display:block;width:100%;aspect-ratio:5/4;border:0;border-radius:24px;overflow:hidden;background:#164d40;cursor:zoom-in}
      .ag-gallery-item:nth-child(even) .ag-gallery-photo{aspect-ratio:4/5}
      .ag-gallery-photo img{object-fit:cover;transition:transform .4s ease}
      .ag-gallery-item .ag-gallery-photo.ag-gallery-group-photo{aspect-ratio:4/3}
      .ag-gallery-group-photo img{object-fit:contain}
      .ag-gallery-photo:hover img{transform:scale(1.035)}
      .ag-gallery-view{display:inline-block;margin:12px 0 0;padding:0;background:none;border:0;color:#07543f;text-decoration:underline;text-underline-offset:5px;cursor:pointer;font-size:13px}
      .ag-gallery-note{color:#526158;font-size:13px;margin-top:48px}
      .ag-lightbox{position:fixed;inset:0;z-index:9999;background:#071d17f5;display:flex;align-items:center;justify-content:center;padding:50px 20px}
      .ag-lightbox-inner{width:min(90vw,1000px);text-align:center}
      .ag-lightbox-image{position:relative;height:min(70vh,700px)}
      .ag-lightbox-controls{display:flex;justify-content:center;gap:20px;margin-top:16px}
      .ag-lightbox-controls button,.ag-lightbox-close{background:white;color:#07543f;border:0;border-radius:6px;padding:10px 16px;cursor:pointer}
      .ag-lightbox-close{position:absolute;right:20px;top:20px}
      @media(max-width:700px){.ag-gallery{padding:40px 0 56px}.ag-gallery-grid{grid-template-columns:1fr;gap:40px}.ag-gallery-item:nth-child(even){margin-top:0}.ag-gallery-item:nth-child(even) .ag-gallery-photo{aspect-ratio:5/4}.ag-gallery-heading{margin-bottom:32px}}
    `}</style>
    <div className="page-width">
      <div className="ag-gallery-heading"><h1>Our <em className="ag-editorial-accent">Gallery</em></h1><p>Key findings and challenges from our community consultation in Musanze. These findings reflect shared concerns and do not describe specific individuals pictured.</p></div>
      <div className="ag-gallery-feature" aria-label="Community photographs and video">
        <figure><button className="ag-gallery-real-photo" onClick={()=>setActive(0)} aria-label="View full community gathering photograph"><Image src={photos[0].src} alt={photos[0].alt} fill sizes="(max-width:700px) 90vw, 48vw" /></button><figcaption><h2 className="ag-gallery-finding">{photos[0].finding}</h2><p className="ag-gallery-finding-copy">{photos[0].description}</p></figcaption></figure>
        <figure><video controls playsInline preload="metadata" poster="/community-gathering-poster.webp" aria-label="Community gathering video, silent clip"><source src="/community-gathering-real.mp4" type="video/mp4" />Your browser does not support video playback.</video><figcaption><h2 className="ag-gallery-finding">Participation of local leadership</h2><p className="ag-gallery-finding-copy">The Village Chief participated in the consultation. Local leaders play an important role in mobilising communities, identifying vulnerable households, sharing health information and promoting inclusion. Sustainable support depends on collaboration among families, healthcare providers, community leaders and local authorities.</p><small>Community in conversation · Short silent video</small></figcaption></figure>
      </div>
      <div className="ag-gallery-themes"><h2>Key findings and challenges</h2></div>
      <div className="ag-gallery-grid">{photos.slice(1).map((photo,i)=><article className="ag-gallery-item" key={photo.src}><button className={photo.src==='/community-team-moment.webp'?'ag-gallery-photo ag-gallery-group-photo':'ag-gallery-photo'} onClick={()=>setActive(i+1)} aria-label={'View '+photo.title}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width:700px) 90vw, 45vw" /></button><div className="ag-gallery-finding-block"><h2 className="ag-gallery-finding">{photo.finding}</h2><p className="ag-gallery-finding-copy">{photo.description}</p><button className="ag-gallery-view" onClick={()=>setActive(i+1)}>View photo</button></div></article>)}</div>
    </div>
    {active!==null&&<div className="ag-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={()=>setActive(null)}><button autoFocus className="ag-lightbox-close" onClick={()=>setActive(null)}>Close</button><div className="ag-lightbox-inner" onClick={e=>e.stopPropagation()}><div className="ag-lightbox-image"><Image src={photos[active].src} alt={photos[active].alt} fill sizes="90vw" style={{objectFit:'contain'}} /></div><h2>{photos[active].title}</h2><div className="ag-lightbox-controls"><button onClick={()=>setActive((active+photos.length-1)%photos.length)}>Previous</button><button onClick={()=>setActive((active+1)%photos.length)}>Next</button></div></div></div>}
  </main>
}

function InvolvedPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="GET INVOLVED" title="Get involved with AGASEKE" description="Help improve mental health access, family support and social inclusion in Rwanda." image="/community-support.png" alt="Community support and connection" /><section id="ways-to-help" className="section-space page-width" style={{scrollMarginTop:105}}><div className="involved-options"><article id="volunteer"><span>01 / VOLUNTEER</span><h2>{t.volunteer}</h2><p>Offer professional skills, practical support or time. Volunteer opportunities will be confirmed as the organization secures registration and develops safeguarding procedures.</p><Link href="/contact" className="text-link">Start a conversation<ArrowRight /></Link></article><article id="partner"><span>02 / PARTNER</span><h2>{t.partner}</h2><p>We welcome collaboration with healthcare facilities, local authorities, educational institutions, civil society and development partners.</p><Link href="/contact" className="text-link">Discuss a partnership<ArrowRight /></Link></article><article><span>03 / SUPPORT</span><h2>{t.donate}</h2><p>Funding approaches are being developed. We will share approved channels and clear accountability information before accepting public donations.</p><Link href="/donate" className="text-link">Read our funding note<ArrowRight /></Link></article></div></section><FinalCta t={t} /></main>
}

const contactEmail = 'agasekecommunity@gmail.com'
const instagramURL = 'https://www.instagram.com/agasekecommunity/'

function ContactPage({ email, setEmail, formMessage, setFormMessage }: { t: Copy; email: string; setEmail: (value: string) => void; formMessage: string; setFormMessage: (value: string) => void }) {
  const formId = process.env.NEXT_PUBLIC_CONTACT_FORM_ID?.trim() || ''
  const directSending = /^[a-zA-Z0-9_-]+$/.test(formId)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  return <main>
    <PageHero eyebrow="CONTACT" title="Contact AGASEKE Community" description="Connect with us about community support, partnerships or volunteering." />
    <section className="section-space page-width contact-grid">
      <div>
        <span className="eyebrow">HEADQUARTERS</span>
        <h2><EditorialTitle text="Our headquarters in Musanze"/></h2>
        <address>Burera Village<br />Ruhengeri Cell, Muhoza Sector<br />Musanze District, Northern Province<br />Republic of Rwanda</address>
        <div style={{display:'grid',gap:20,marginBottom:32}}>
          <div>
            <span className="eyebrow" style={{display:'block',marginBottom:7}}>EMAIL</span>
            <a href={'mailto:'+contactEmail} style={{color:'#07543f',fontWeight:600,overflowWrap:'anywhere'}}>{contactEmail}</a>
          </div>
          <div>
            <span className="eyebrow" style={{display:'block',marginBottom:7}}>INSTAGRAM</span>
            <a href={instagramURL} target="_blank" rel="noopener noreferrer" className="text-link">@agasekecommunity<ArrowUpRight aria-hidden="true"/></a>
          </div>
        </div>
        <span className="eyebrow">ORGANIZATIONAL STATUS</span>
        <p>{keyTranslations.en.proposalStatus}</p>
      </div>
      <form className="contact-form" onSubmit={async (event) => {
        event.preventDefault()
        if (sending) return
        const form = event.currentTarget
        const data = new FormData(form)
        const name = String(data.get('name') || '').trim()
        const sender = String(data.get('email') || '').trim()
        const topic = String(data.get('topic') || 'General enquiry')
        const message = String(data.get('message') || '').trim()
        if (!name || !sender || !message) {
          setSendError(true)
          setFormMessage('Please complete all required fields.')
          return
        }
        const subject = 'AGASEKE Community enquiry: ' + topic
        const body = ['Name: ' + name, 'Email: ' + sender, 'Topic: ' + topic, '', message].join('\n')
        setSendError(false)
        if (!directSending) {
          const gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(contactEmail) + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
          window.open(gmail, '_blank', 'noopener,noreferrer')
          setFormMessage('Review and send your draft in Gmail. Your message has not been sent yet.')
          return
        }
        if (data.get('_gotcha')) return
        setSending(true)
        setFormMessage('')
        try {
          const response = await fetch('https://formspree.io/f/' + encodeURIComponent(formId), {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: data,
            signal: AbortSignal.timeout(15000),
          })
          const result = await response.json().catch(() => null)
          if (!response.ok || result?.ok === false || result?.errors?.length) {
            throw new Error('Unable to send')
          }
          setFormMessage('Thank you. Your message has been submitted successfully.')
          form.reset()
          setEmail('')
        } catch {
          setSendError(true)
          setFormMessage('Your message could not be sent. Please try again or email us directly.')
        } finally {
          setSending(false)
        }
      }}>
        <span className="eyebrow">SEND A MESSAGE</span>
        <div aria-hidden="true" style={{position:'absolute',left:'-10000px',width:1,height:1,overflow:'hidden'}}><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="_gotcha" tabIndex={-1} autoComplete="off"/></div>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" autoComplete="name" required maxLength={100}/>
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="contact-topic">I’m interested in</label>
        <select id="contact-topic" name="topic"><option>Partnership</option><option>Volunteering</option><option>General enquiry</option><option>Community support</option><option>Donation enquiry</option></select>
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows={5} required maxLength={1500}/>
        <p style={{fontSize:13,color:'#526158',margin:'4px 0'}}>{directSending ? 'Messages are processed by our contact form provider and forwarded to our email.' : 'Opens Gmail with your message ready to send.'} Please avoid including confidential medical information.</p>
        <button className="button button-green" type="submit" disabled={sending}>{sending ? 'Sending…' : directSending ? 'Send message' : 'Send via Gmail'}<ArrowRight aria-hidden="true"/></button>
        {formMessage && <p className="form-feedback" role={sendError ? 'alert' : 'status'}>{formMessage} {(sendError || !directSending) && <a href={'mailto:'+contactEmail} style={{textDecoration:'underline'}}>Email us directly</a>}</p>}
      </form>
    </section>
  </main>
}

function DonatePage({ t }: { t: Copy }) {
  const [frequency, setFrequency] = useState('One-Time')
  const [amount, setAmount] = useState('25')
  const [custom, setCustom] = useState('')
  const [donor, setDonor] = useState('Individual')
  const [dedicate, setDedicate] = useState(false)
  const [notice, setNotice] = useState(false)
  const valid = Number(amount === 'other' ? custom : amount) > 0
  const choice = (label: string, selected: boolean, action: () => void) => <button type="button" aria-pressed={selected} onClick={() => { action(); setNotice(false) }} style={{flex:1, minHeight:45, border:'1px solid #17483b', borderRadius:4, background:selected?'#e2eee8':'#fff', color:'#173b31', fontWeight:600, cursor:'pointer'}}>{label}</button>
  return <main className="ag-donate-page" style={{background:'transparent',color:'#202820',padding:'56px 20px 72px'}}>
    <div style={{maxWidth:380,margin:'0 auto',fontFamily:'inherit'}}>
      <h1 style={{fontFamily:'inherit',fontSize:26,lineHeight:1.25,fontWeight:700,margin:'0 0 14px'}}>Support <em className="ag-editorial-accent" style={{color:"#07543f"}}>AGASEKE Community</em></h1>
      <p style={{fontSize:15,lineHeight:1.65,margin:'0 0 16px'}}>Your support can help address barriers to mental healthcare, transport, family support, education and sustainable livelihoods.</p>
      <p style={{fontSize:14,lineHeight:1.6,margin:'0 0 24px',color:'#53645b'}}>Online giving is not yet available. Approved donation channels will be shared when ready.</p>
      <form onSubmit={e=>{e.preventDefault();setNotice(true)}} style={{display:'grid',gap:14}}>
        <span style={{fontWeight:600}}>Frequency</span>
        <div style={{display:'flex',gap:10}}>{['One-Time','Monthly'].map(v=><div key={v} style={{display:'flex',flex:1}}>{choice(v,frequency===v,()=>setFrequency(v))}</div>)}</div>
        <span style={{fontWeight:600}}>Amount (USD)</span>
        <div style={{display:'flex',gap:10}}>{['25','50','100'].map(v=><div key={v} style={{display:'flex',flex:1}}>{choice('$'+v,amount===v,()=>setAmount(v))}</div>)}</div>
        <input aria-label="Other donation amount in USD" type="number" min="1" step="0.01" placeholder="$ Other" value={custom} onFocus={()=>setAmount('other')} onChange={e=>{setCustom(e.target.value);setAmount('other');setNotice(false)}} required={amount==='other'} style={{width:'100%',minHeight:45,border:'1px solid #17483b',borderRadius:4,textAlign:'center',background:amount==='other'?'#e2eee8':'#fff',color:'#173b31'}} />
        <span style={{fontWeight:600}}>I am donating as</span>
        <div style={{display:'flex',gap:10}}>{['Individual','Company'].map(v=><div key={v} style={{display:'flex',flex:1}}>{choice(v,donor===v,()=>setDonor(v))}</div>)}</div>
        <label style={{display:'flex',alignItems:'center',gap:8,fontSize:14}}><input type="checkbox" checked={dedicate} onChange={e=>setDedicate(e.target.checked)} /> I would like to dedicate this gift.</label>
        {dedicate && <input aria-label="Dedication name" placeholder="In honor of" style={{padding:12,border:'1px solid #17483b',borderRadius:4}} />}
        <button type="submit" disabled={!valid} style={{background:'#07543F',color:'#fff',border:0,borderRadius:4,minHeight:46,fontWeight:700,cursor:valid?'pointer':'not-allowed',opacity:valid?1:.5}}>Donate</button>
        {notice && <p role="status" style={{fontSize:14,lineHeight:1.6}}>Online donations are not yet available. No payment has been collected. <Link href="/contact" style={{textDecoration:'underline'}}>Contact us</Link> to discuss support.</p>}
        <p style={{fontSize:12,color:'#53645b',lineHeight:1.5}}>Donation form preview. No payment is collected.</p>
      </form>
    </div>
  </main>
}

function AdminPage({ t }: { t: Copy }) {
  return <main className="admin-page"><div className="admin-top"><Link href="/" className="brand"><Image src="/agaseke-logo-source.png" alt="AGASEKE Community" width={54} height={54} /><span className="brand-caption"><strong>AGASEKE</strong><span>CONTENT STUDIO</span></span></Link><span className="status-tag">PREVIEW MODE</span></div><section className="admin-welcome"><span className="eyebrow">ADMINISTRATION · CONCEPT</span><h1><EditorialTitle text={t.adminPreview}/></h1><p>{t.adminNotice}</p></section><div className="admin-warning"><strong>Not ready for live publishing</strong><span>No login, database, file storage or publishing controls are connected. This dashboard is a layout prototype only.</span></div><section className="admin-metrics"><div><span>PUBLIC STORIES</span><strong>0</strong><i>None published</i></div><div><span>CONFIRMED PARTNERS</span><strong>0</strong><i>Section hidden on public site</i></div><div><span>VERIFIED REPORTS</span><strong>0</strong><i>None published</i></div><div><span>DISTRICT COVERAGE</span><strong>0</strong><i>None confirmed</i></div></section><div className="admin-grid"><AdminPanel title="Content & updates" label="Stories, events, notices" /><AdminPanel title="Programs" label="5 programme descriptions" /><AdminPanel title="Impact reporting" label="Targets and verified actuals" /><AdminPanel title="Partners & team" label="Verified profiles only" /><AdminPanel title="Resources" label="Approved public downloads" /><AdminPanel title="Site languages" label="English" /></div><Link className="text-link" href="/">Return to public website<ArrowRight /></Link></main>
}

function AdminPanel({ title, label }: { title: string; label: string }) { return <article className="admin-panel"><div><span className="admin-panel-icon">A</span><span className="status-tag">NOT CONNECTED</span></div><h2>{title}</h2><p>{label}</p><button type="button" disabled>Editing unavailable</button></article> }

function FinalCta({ t }: { t: Copy }) { return <section className="final-cta"><div className="page-width final-cta-inner"><span className="eyebrow light"><Tr>A SHARED FUTURE</Tr></span><h2><EditorialTitle text={t.noOne}/></h2><p>{t.cta}</p><div className="hero-actions"><Link href="/donate" className="button button-gold">{t.donate}<ArrowUpRight /></Link><a href="/get-involved#ways-to-help" className="button button-outline-dark">{t.involvedTitle}<ArrowRight aria-hidden="true"/></a></div></div></section> }

function PageHero({ eyebrow, title, description, image, alt }: { eyebrow: string; title: string; description: string; image?: string; alt?: string }) { return <section className="page-hero"><div className={image ? "page-width page-hero-grid" : "page-width"}><div><span className="eyebrow"><Tr>{eyebrow}</Tr></span><h1><EditorialTitle text={title}/></h1><p><Tr>{description}</Tr></p></div>{image && <div className="page-hero-image"><Image src={image} alt={alt ?? ''} fill priority sizes="(max-width: 800px) 100vw, 45vw" className="cover-image" /><span className="image-disclosure"><Tr>Illustrative image · not a programme photograph</Tr></span></div>}</div></section> }

function InvolveCard({ href, number, title, description }: { href: string; number: string; title: string; description: string }) { return <Link href={href} className="involve-card"><span>{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight aria-hidden="true" /></Link> }

function Footer({ nav, t }: { nav: (typeof navTranslations)[Language]; t: Copy }) {
  return <footer className="site-footer"><div className="page-width footer-main"><div className="footer-brand"><Link href="/" className="brand"><Image src="/agaseke-logo-source.png" alt="AGASEKE Community" width={62} height={62} /><span className="brand-caption"><strong>AGASEKE</strong><span>COMMUNITY</span></span></Link><p>Together We Heal, Grow and Belong.</p></div><div className="footer-links"><span className="eyebrow light"><Tr>EXPLORE</Tr></span>{links.slice(1).map(([href, key]) => <Link key={href} href={href}>{nav[key]}</Link>)}</div><div className="footer-links"><span className="eyebrow light"><Tr>CONNECT</Tr></span><a href="/get-involved#ways-to-help">{nav.involved}</a><Link href="/contact">{t.contactUs}</Link><Link href="/donate">{nav.donate}</Link><a href={'mailto:'+contactEmail} style={{display:'flex',alignItems:'center',gap:9,overflowWrap:'anywhere',maxWidth:'100%'}}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e9c66d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span>{contactEmail}</span></a><a href={instagramURL} target="_blank" rel="noopener noreferrer" style={{display:'flex',alignItems:'center',gap:9,maxWidth:'100%'}} aria-label="Instagram: @agasekecommunity"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e9c66d" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#e9c66d" stroke="none"/></svg><span>@agasekecommunity</span></a></div><div className="footer-address"><span className="eyebrow light">RWANDA</span><p>Burera Village, Ruhengeri Cell<br />Muhoza Sector, Musanze District<br />Northern Province</p><Link href="/about#registration"><Tr>Registration status</Tr><ArrowUpRight /></Link></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} AGASEKE Community · Registration approval not confirmed.</span><span>Care · Dignity · Inclusion</span></div></footer>
}

function NotFound() { return <main className="not-found page-width"><span className="eyebrow">404 — NOT FOUND</span><h1>This page isn’t woven into the site yet.</h1><Link href="/" className="button button-green">Return home<ArrowRight /></Link></main> }
