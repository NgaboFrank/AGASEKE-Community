'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { phases, programs, targets, navTranslations, keyTranslations } from './site-data'
import type { Program } from './site-data'

type Language = 'en' | 'rw' | 'fr'
type Copy = typeof keyTranslations.en

const links = [
  ['/', 'home'], ['/about', 'about'], ['/programs', 'programs'], ['/impact', 'impact'],
  ['/resources', 'resources'], ['/gallery', 'gallery'], ['/get-involved', 'involved'], ['/contact', 'contact'],
] as const

function getSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem('agaseke-language')
  return saved === 'rw' || saved === 'fr' ? saved : 'en'
}

export function Site() {
  const pathname = usePathname()
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [formMessage, setFormMessage] = useState('')
  const t = keyTranslations[language] as Copy
  const nav = navTranslations[language]

  useEffect(() => { setLanguage(getSavedLanguage()) }, [])
  useEffect(() => { document.documentElement.lang = language }, [language])
  useEffect(() => { setMenuOpen(false); setFormMessage('') }, [pathname])

  function changeLanguage(next: Language) {
    setLanguage(next)
    window.localStorage.setItem('agaseke-language', next)
  }

  const slug = pathname.split('/').filter(Boolean).at(-1) ?? ''
  const program = pathname.startsWith('/programs/') ? programs.find((item) => item.slug === slug) : undefined

  return (
    <div className="site" lang={language}>
      <div className="proposal-bar"><span className="proposal-dot" />{nav.notice}<Link href="/about#registration">{language === 'fr' ? 'En savoir plus' : language === 'rw' ? 'Menya byinshi' : 'Learn more'}</Link></div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="AGASEKE Community home">
          <Image src="/agaseke-logo-source.png" alt="AGASEKE Community — Together We Heal, Grow and Belong" width={68} height={68} priority />
          <span className="brand-caption"><strong>AGASEKE</strong><span>COMMUNITY</span></span>
        </Link>
        <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
          {links.map(([href, key]) => <Link key={href} href={href} className={pathname === href || (href === '/programs' && pathname.startsWith('/programs')) ? 'nav-link active' : 'nav-link'}>{nav[key]}</Link>)}
          <label className="language-picker"><span className="sr-only">Language</span><select value={language} onChange={(event) => changeLanguage(event.target.value as Language)} aria-label="Select language"><option value="en">EN</option><option value="rw">RW</option><option value="fr">FR</option></select></label>
          <Link href="/donate" className="button button-small button-gold">{nav.donate}<ArrowUpRight aria-hidden="true" /></Link>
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
    </div>
  )
}

function HomePage({ t, language }: { t: Copy; language: Language }) {
  const pillars = [
    [t.care, language === 'fr' ? 'Accéder aux soins appropriés et maintenir le lien avec les professionnels.' : language === 'rw' ? 'Kugera ku buvuzi bukwiye no gukomeza gukurikirana abatanga serivisi.' : 'Access appropriate care and stay connected to qualified providers.'],
    [t.protection, language === 'fr' ? 'Renforcer les familles, la sécurité et les orientations adaptées.' : language === 'rw' ? 'Gukomeza imiryango, umutekano no kohereza abantu ku bafasha babishoboye.' : 'Strengthen families, safeguarding and appropriate referrals.'],
    [t.inclusion, language === 'fr' ? 'Faire reculer la stigmatisation et créer des espaces d’appartenance.' : language === 'rw' ? 'Kurwanya guhezwa no kubaka aho buri wese yumva ari uwe.' : 'Challenge stigma and create room for belonging.'],
    [t.empowerment, language === 'fr' ? 'Ouvrir des possibilités d’apprentissage, de réadaptation et de moyens de subsistance.' : language === 'rw' ? 'Gutanga amahirwe yo kwiga, gusubirana n’imibereho irambye.' : 'Open pathways to learning, rehabilitation and livelihoods.'],
  ]
  return <main>
    <section className="home-hero">
      <Image src="/community-gathering.png" alt="Rwandan community members listening and sharing in conversation" fill priority sizes="100vw" className="hero-photo" />
      <div className="hero-wash" />
      <div className="hero-content page-width"><span className="eyebrow light">{t.kicker}</span><h1>{t.headline}</h1><p>{t.intro}</p><div className="hero-actions"><Link href="/donate" className="button button-gold">{t.support}<ArrowUpRight aria-hidden="true" /></Link><Link href="/programs" className="button button-outline-light">{t.discover}<ArrowRight aria-hidden="true" /></Link></div><div className="hero-footnote"><span>01 / 04</span><span className="hero-line" /><span>ILLUSTRATIVE IMAGE · RWANDA</span></div></div>
      <div className="hero-side-label">MENTAL HEALTH RECOVERY · RWANDA</div>
    </section>

    <section className="intro-section section-space page-width">
      <div className="intro-image-wrap"><Image src="/agaseke-weaving.png" alt="The woven strands of an Agaseke basket, a symbol of unity" fill sizes="(max-width: 800px) 100vw, 45vw" className="cover-image" /><div className="image-caption">A stronger whole, woven strand by strand.</div></div>
      <div className="intro-copy"><span className="eyebrow">01 — {language === 'fr' ? 'QUI NOUS SOMMES' : language === 'rw' ? 'TUMENYE' : 'WHO WE ARE'}</span><h2>{t.who}</h2><p>{t.whoText}</p><p className="muted-copy">Our name draws on a Rwandan symbol of unity, resilience, dignity, protection and shared responsibility.</p><Link href="/about" className="text-link">{t.learn}<ArrowRight aria-hidden="true" /></Link></div>
    </section>

    <section className="programs-section section-space">
      <div className="page-width"><div className="section-heading-row"><div><span className="eyebrow">02 — OUR WORK</span><h2>{t.programsTitle}</h2><p className="section-intro">{t.programsIntro}</p></div><Link href="/programs" className="text-link desktop-link">{t.discover}<ArrowRight aria-hidden="true" /></Link></div>
        <div className="program-grid">{programs.map((item, index) => <ProgramCard key={item.slug} program={item} index={index} readMore={t.readMore} />)}</div>
      </div>
    </section>

    <section className="target-band section-space"><div className="page-width"><div className="target-heading"><div><span className="eyebrow light">03 — A FIVE-YEAR AMBITION</span><h2>{t.proposed}</h2></div><p>{t.targetsNote}</p></div><div className="target-grid">{targets.map((item, index) => <div className="target-item" key={item.value}><span className="target-value">{item.value}<sup>{index === 6 ? '+' : ''}</sup></span><span className="target-label">{item.label}</span></div>)}<div className="target-item"><span className="target-value">30</span><span className="target-label">districts, progressively</span></div></div><div className="target-disclaimer"><span className="status-tag">{t.proposedLabel}</span><span>Planning figures are subject to needs assessment, partner capacity and funding.</span></div></div></section>

    <section className="approach-section section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">04 — OUR APPROACH</span><h2>{t.approach}</h2><p className="section-intro">Like interwoven strands, each pillar supports the next.</p></div><span className="basket-mark" aria-hidden="true">A</span></div><div className="pillar-grid">{pillars.map(([title, text], index) => <div key={title} className="pillar-card"><span className="pillar-number">0{index + 1}</span><div className={`pillar-mark pillar-mark-${index + 1}`} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>)}</div></section>

    <section className="faith-section"><div className="faith-image"><Image src="/community-support.png" alt="Community members share a conversation in an outdoor setting" fill sizes="(max-width: 800px) 100vw, 50vw" className="cover-image" /></div><div className="faith-copy"><span className="eyebrow light">05 — OUR INSPIRATION</span><h2>{t.faith}</h2><p>{t.faithText}</p><blockquote>“Whatever you did for one of the least of these brothers and sisters of mine, you did for me.”<cite>Matthew 25:40</cite></blockquote><div className="scripture-list"><span>Galatians 6:2</span><span>1 Corinthians 12:12–26</span></div></div></section>

    <section className="stories-section section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">06 — LEARNING & UPDATES</span><h2>{t.stories}</h2><p className="section-intro">{t.storiesIntro}</p></div><Link href="/resources" className="text-link desktop-link">{t.resources}<ArrowRight aria-hidden="true" /></Link></div><div className="editorial-empty"><div className="empty-symbol" aria-hidden="true">A</div><div><span className="eyebrow">A NOTE ON OUR STORIES</span><p>{t.availableSoon}</p></div><Link href="/resources" aria-label="Read about our planned resources"><ArrowUpRight /></Link></div></section>

    <section className="involve-section section-space"><div className="page-width"><span className="eyebrow light">07 — JOIN THE CIRCLE</span><h2>{t.involvedTitle}</h2><div className="involve-grid"><InvolveCard href="/get-involved#volunteer" number="01" title={t.volunteer} description="Share your skills, time or lived experience in a safe and respectful way." /><InvolveCard href="/get-involved#partner" number="02" title={t.partner} description="Connect expertise and local relationships to strengthen a support network." /><InvolveCard href="/donate" number="03" title={t.donate} description="Help make compassionate, practical support possible as the organization develops." /></div></div></section>

    <NewsletterSection t={t} />
    <FinalCta t={t} />
  </main>
}

function NewsletterSection({ t }: { t: Copy }) {
  const [submitted, setSubmitted] = useState(false)
  return <section className="newsletter section-space page-width"><div><span className="eyebrow">STAY CONNECTED</span><h2>Occasional notes from our work.</h2><p>{t.subscribe} {t.formNotice}</p></div><form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><label htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" autoComplete="email" required placeholder="you@example.org" /><label className="consent-check"><input type="checkbox" required /><span>I agree to receive occasional organizational updates. I can withdraw my consent at any time.</span></label><button className="button button-outline-dark" type="submit">Preview sign-up<ArrowRight aria-hidden="true" /></button>{submitted && <p className="form-feedback" role="status">{t.formNotice}</p>}</form></section>
}

function ProgramCard({ program, index, readMore }: { program: Program; index: number; readMore: string }) {
  return <Link href={`/programs/${program.slug}`} className="program-card"><div className="program-card-image"><Image src={program.image} alt={program.imageAlt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="cover-image" /><span className="program-index">0{index + 1}</span></div><div className="program-card-copy"><h3>{program.title}</h3><p>{program.summary}</p><span className="text-link">{readMore}<ArrowRight aria-hidden="true" /></span></div></Link>
}

function AboutPage({ t, language }: { t: Copy; language: Language }) {
  const values = language === 'fr' ? ['Compassion et empathie', 'Foi en Jésus-Christ', 'Dignité et respect', 'Unité et solidarité', 'Intégrité et responsabilité', 'Inclusion et non-discrimination', 'Résilience et espoir', 'Autonomisation et indépendance', 'Professionnalisme', 'Gestion responsable'] : language === 'rw' ? ['Impuhwe no kwishyira mu mwanya w’abandi', 'Kwizera Yesu Kristo', 'Agaciro no kubahana', 'Ubumwe n’ubufatanye', 'Ubunyangamugayo n’inshingano', 'Kudaheza no kutavangura', 'Kudacogora n’icyizere', 'Kongera ubushobozi n’ubwigenge', 'Ubunyamwuga', 'Gucunga umutungo neza'] : ['Compassion and empathy', 'Faith in Jesus Christ', 'Human dignity and respect', 'Unity and solidarity', 'Integrity and accountability', 'Inclusion and non-discrimination', 'Resilience and hope', 'Empowerment and independence', 'Professionalism and evidence', 'Stewardship and sustainability']
  return <main><PageHero eyebrow="ABOUT AGASEKE COMMUNITY" title="A shared commitment to care, dignity and belonging." description="A proposed Rwandan organization building a connected, compassionate response to mental health and social inclusion." image="/agaseke-weaving.png" alt="Traditional basket weaving, symbolizing unity and shared responsibility" />
    <section className="proposed-note page-width"><span className="status-tag">PROPOSED ORGANIZATION</span><p>{t.proposalStatus}</p></section>
    <section className="content-section section-space page-width content-columns"><div><span className="eyebrow">OUR BEGINNING</span><h2>Recovery is never woven alone.</h2></div><div><p>AGASEKE Community is a proposed non-profit organization dedicated to improving the lives of people living with mental health conditions in Rwanda. It will bring together people with lived experience, families, qualified healthcare professionals, community leaders, public institutions and supporters.</p><p>The organization responds to interconnected challenges: accessing complete care, treatment continuity, financial hardship, caregiver burden, abandonment, stigma, discrimination and limited access to rehabilitation or livelihoods.</p><p>Children, adolescents and young adults receive particular attention because timely support can protect education, development, relationships and long-term independence.</p></div></section>
    <section className="vision-section"><div className="page-width vision-grid"><div><span className="eyebrow light">OUR VISION</span><h2>A Rwanda where every person living with a mental health condition is treated with dignity, receives appropriate and continuous care, and has the opportunity to recover and participate in society.</h2></div><div><span className="eyebrow light">OUR MISSION</span><p>To improve access to comprehensive mental health care and promote protection, recovery, family support, social inclusion and sustainable livelihoods for vulnerable people throughout Rwanda, with particular emphasis on young people.</p></div></div></section>
    <section className="section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">OUR VALUES</span><h2>Principles woven through our work.</h2></div><p className="section-intro">Inspired by the Agaseke, made stronger through shared responsibility.</p></div><div className="values-grid">{values.map((value, index) => <div className="value-item" key={value}><span>0{index + 1}</span><h3>{value}</h3></div>)}</div></section>
    <section className="content-section section-space page-width content-columns"><div><span className="eyebrow">FAITH & SERVICE</span><h2>Compassion, without conditions.</h2></div><div><p>Christian faith and the teachings of Jesus Christ inspire service, compassion and respect for human dignity. Matthew 25:40, Galatians 6:2 and 1 Corinthians 12:12–26 offer guiding principles for solidarity and care.</p><p>Faith motivates service; it is never a condition for assistance. Services will be accessible without discrimination based on religion, ethnicity, disability, gender or socioeconomic status, and without religious coercion.</p></div></section>
    <section className="governance-band" id="registration"><div className="page-width governance-grid"><div><span className="eyebrow light">{t.registration}</span><h2>Building trust from the beginning.</h2></div><div><p>{t.proposalStatus}</p><p>Governance, leadership and team profiles will be added only after information is verified and approved for publication. The organization’s proposed governance includes transparent financial controls, safeguarding, data protection, responsible procurement and regular monitoring.</p><span className="status-tag status-light">NO VERIFIED LEADERSHIP PROFILES PUBLISHED</span></div></div></section>
    <section className="section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">OUR STRATEGIC PLAN</span><h2>Five years, built step by step.</h2></div><Link href="/strategic-plan" className="text-link">View the roadmap<ArrowRight /></Link></div><PhaseList /></section>
  </main>
}

function ProgramsPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="OUR PROGRAMMES" title={t.programsTitle} description="A connected model of care, protection, inclusion and empowerment — developed with families, communities and qualified partners." image="/community-gathering.png" alt="Community members share a thoughtful conversation" /><section className="section-space page-width"><div className="program-grid program-grid-large">{programs.map((item, index) => <ProgramCard key={item.slug} program={item} index={index} readMore={t.readMore} />)}</div><p className="clinical-notice"><strong>Clinical boundaries:</strong> {t.clinicalNotice}</p></section></main>
}

function ProgramPage({ program, t }: { program: Program; t: Copy }) {
  return <main><PageHero eyebrow="OUR PROGRAMMES / PROGRAMME DETAIL" title={program.title} description={program.summary} image={program.image} alt={program.imageAlt} /><section className="clinical-notice page-width"><strong>Clinical boundaries:</strong> {t.clinicalNotice}</section><section className="detail-layout section-space page-width"><aside className="detail-aside"><span className="eyebrow">IN THIS PROGRAMME</span><a href="#overview">{t.overview}</a><a href="#challenges">{t.challenges}</a><a href="#activities">{t.activities}</a><Link href="/resources">{t.resources}</Link></aside><div className="detail-body"><section id="overview"><span className="eyebrow">01 — {t.overview}</span><h2>{program.title}</h2><p>{program.overview}</p></section><section id="challenges"><span className="eyebrow">02 — {t.challenges}</span><ul className="editorial-list">{program.challenges.map((item) => <li key={item}>{item}</li>)}</ul></section><section><span className="eyebrow">03 — {t.objectives}</span><ul className="editorial-list">{program.objectives.map((item) => <li key={item}>{item}</li>)}</ul></section><section id="activities"><span className="eyebrow">04 — {t.activities}</span><ul className="editorial-list">{program.activities.map((item) => <li key={item}>{item}</li>)}</ul></section><section><span className="eyebrow">05 — {t.beneficiaries}</span><p>{program.beneficiaries}</p><span className="eyebrow">{t.outcomes}</span><p>{program.outcome}</p></section><section className="detail-actions"><Link href="/donate" className="button button-green">{t.supportProgram}<ArrowUpRight /></Link><Link href="/contact" className="text-link">{t.enquiry}<ArrowRight /></Link></section></div></section></main>
}

function ImpactPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="OUR IMPACT & TRANSPARENCY" title="Measure what matters. Report what is real." description="Proposed ambitions are not achieved results. We will publish verified information as programmes are approved and delivery begins." image="/community-support.png" alt="Community support and connection" /><section className="section-space page-width"><div className="target-heading light-heading"><div><span className="eyebrow">2027–2031 · PROPOSED</span><h2>{t.proposed}</h2></div><p>{t.targetsNote}</p></div><div className="impact-targets">{targets.map((target) => <div className="impact-target" key={target.value}><strong>{target.value}</strong><span>{target.label}</span><i>Proposed target · not yet achieved</i></div>)}<div className="impact-target"><strong>30</strong><span>districts with programme or referral partnerships</span><i>Progressive ambition · not current coverage</i></div></div></section>
    <section className="coverage-section section-space"><div className="page-width coverage-grid"><div><span className="eyebrow">DISTRICT COVERAGE</span><h2>Planned reach is not active coverage.</h2><p>District coverage will be updated only when programme activity or referral partnerships are verified. No district-level coverage is claimed in this preview.</p><div className="coverage-legend"><span><i className="legend-dot planned" />Planned ambition</span><span><i className="legend-dot partner" />Confirmed referral partnership</span><span><i className="legend-dot active" />Active operational district</span></div></div><div className="rwanda-panel"><div className="rwanda-map"><span>RWANDA</span><div className="district-tiles" aria-label="District coverage map, no districts currently marked active"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><p>No confirmed operational districts published</p></div><span className="map-caption">Coverage will be reported with a clear status and verified date.</span></div></div></section>
    <section className="section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">ACCOUNTABILITY</span><h2>Evidence before claims.</h2><p className="section-intro">Monitoring will include baseline data, routine performance review, beneficiary feedback, evaluation and transparent reporting.</p></div></div><div className="accountability-grid"><div><span>01</span><h3>Reach & access</h3><p>Documented beneficiary support, age groups and referral linkages.</p></div><div><span>02</span><h3>Caregiver support</h3><p>Participation in structured education and peer-support activities.</p></div><div><span>03</span><h3>Recovery pathways</h3><p>Rehabilitation, education and livelihood participation and outcomes.</p></div><div><span>04</span><h3>Responsible reporting</h3><p>Safeguarding, privacy, financial controls and learning reviews.</p></div></div></section>
    <section className="reports-band"><div className="page-width section-heading-row"><div><span className="eyebrow light">REPORTS & DISCLOSURES</span><h2>Reports will be published after approval.</h2><p>There are no approved annual or financial reports available yet.</p></div><span className="status-tag status-light">NO REPORTS PUBLISHED</span></div></section>
  </main>
}

function StrategyPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="STRATEGIC PLAN · 2027–2031" title="A five-year path toward care, protection and opportunity." description="A proposed roadmap that grows progressively with local needs, legal approval, funding and partner capacity." image="/agaseke-weaving.png" alt="Woven basket detail representing a shared long-term vision" /><section className="section-space page-width"><div className="section-heading-row"><div><span className="eyebrow">FIVE IMPLEMENTATION PHASES</span><h2>Progress, woven over time.</h2></div><span className="status-tag">PROPOSED PLAN</span></div><PhaseList /></section><section className="budget-band"><div className="page-width budget-grid"><div><span className="eyebrow light">PROPOSED FIVE-YEAR BUDGET</span><strong className="budget-amount">$847,458</strong><span className="status-tag status-light">INDICATIVE · SUBJECT TO VALIDATION</span></div><div><h2>Transparent planning. Careful stewardship.</h2><p>The proposed ceiling remains subject to needs assessment, local costing, approval and reconciliation. The source document identifies a listed-allocation subtotal of $800,779 and a $46,679 balance requiring final allocation and reconciliation.</p><p>Annual ceilings, fund availability and partner agreements must be confirmed before commitments are made.</p><Link href="/contact" className="text-link text-link-light">Discuss the proposed plan<ArrowRight /></Link></div></div></section><section className="section-space page-width content-columns"><div><span className="eyebrow">DOWNLOAD</span><h2>Approved public plan</h2></div><div><p>A public download will appear when an approved version of the strategic plan is uploaded. The source document is an organizational planning summary and is not represented here as an approved public plan.</p><span className="button button-disabled" aria-disabled="true">No approved download available</span></div></section></main>
}

function PhaseList() { return <div className="phase-list">{phases.map((phase, index) => <article className="phase-item" key={phase.year}><div className="phase-year">{phase.year}<span>{String(index + 1).padStart(2, '0')}</span></div><div><h3>{phase.title}</h3><p>{phase.text}</p></div><ArrowDownRight aria-hidden="true" /></article>)}</div> }

function ResourcesPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="RESOURCES & LEARNING" title="Knowledge that supports better care." description="A careful, evidence-informed approach to mental health, protection and community inclusion." image="/agaseke-weaving.png" alt="Detail of woven natural fibers" /><section className="section-space page-width"><div className="empty-resource"><span className="eyebrow">PUBLIC RESOURCES</span><h2>{t.availableSoon}</h2><p>Approved reports, learning materials and public documents will be added here when available. No unverified beneficiary stories or testimonials are published.</p><Link href="/strategic-plan" className="text-link">View proposed roadmap<ArrowRight /></Link></div><div className="resource-topics"><div><span>01</span><h3>Mental health care access</h3><p>Qualified referrals and continuity of care.</p></div><div><span>02</span><h3>Family and safeguarding</h3><p>Support that protects dignity and safety.</p></div><div><span>03</span><h3>Inclusion and livelihoods</h3><p>Belonging, learning and opportunity.</p></div></div></section></main>
}

function GalleryPage() {
  const photos = [
    ['/community-gathering.png', 'Community members sharing a conversation', 'COMMUNITY'], ['/agaseke-weaving.png', 'Hands weaving a traditional Agaseke basket', 'CRAFT & CULTURE'], ['/community-support.png', 'A community member and caregiver in conversation', 'CONNECTION'],
  ]
  return <main><PageHero eyebrow="GALLERY" title="Small moments. Shared strength." description="Images are illustrative editorial assets for this preview, not documentary evidence of AGASEKE Community programmes." image="/community-gathering.png" alt="Community members in a gathering" /><section className="section-space page-width"><div className="gallery-grid">{photos.map(([src, alt, label]) => <figure key={src}><div className="gallery-image"><Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 33vw" className="cover-image" /></div><figcaption><span>{label}</span>{alt}</figcaption></figure>)}</div><p className="gallery-note">Photographs are illustrative generated assets for this prototype. Replace them with consent-approved, authentic images before public launch.</p></section></main>
}

function InvolvedPage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="GET INVOLVED" title="A stronger circle starts with people." description="There are many ways to contribute to a future where care, dignity and opportunity are shared." image="/community-support.png" alt="Community support and connection" /><section className="section-space page-width"><div className="involved-options"><article id="volunteer"><span>01 / VOLUNTEER</span><h2>{t.volunteer}</h2><p>Offer professional skills, practical support or time. Volunteer opportunities will be confirmed as the organization secures registration and develops safeguarding procedures.</p><Link href="/contact" className="text-link">Start a conversation<ArrowRight /></Link></article><article id="partner"><span>02 / PARTNER</span><h2>{t.partner}</h2><p>Health facilities, community organizations, schools, employers, public institutions and donors can help shape responsible, locally grounded programmes.</p><Link href="/contact" className="text-link">Discuss a partnership<ArrowRight /></Link></article><article><span>03 / SUPPORT</span><h2>{t.donate}</h2><p>Funding approaches are being developed. We will share approved channels and clear accountability information before accepting public donations.</p><Link href="/donate" className="text-link">Read our funding note<ArrowRight /></Link></article></div></section><FinalCta t={t} /></main>
}

function ContactPage({ t, email, setEmail, formMessage, setFormMessage }: { t: Copy; email: string; setEmail: (value: string) => void; formMessage: string; setFormMessage: (value: string) => void }) {
  return <main><PageHero eyebrow="CONTACT" title="Let’s build a more connected response." description="For partnership discussions, volunteering or general enquiries, reach out to the proposed organization." image="/community-gathering.png" alt="Community members gathering together" /><section className="section-space page-width contact-grid"><div><span className="eyebrow">HEADQUARTERS</span><h2>Rooted in Musanze. Looking toward Rwanda.</h2><address>Burera Village<br />Ruhengeri Cell, Muhoza Sector<br />Musanze District, Northern Province<br />Republic of Rwanda</address><span className="eyebrow">ORGANIZATIONAL STATUS</span><p>{t.proposalStatus}</p><p className="form-notice">{t.formNotice}</p></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setFormMessage(t.formNotice) }}><span className="eyebrow">SEND A NOTE</span><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required /><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /><label htmlFor="contact-topic">I’m interested in</label><select id="contact-topic" name="topic"><option>Partnership</option><option>Volunteering</option><option>General enquiry</option></select><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={5} required /><p className="form-notice">{t.formNotice}</p><button className="button button-green" type="submit">{t.contactUs}<ArrowRight /></button>{formMessage && <p className="form-feedback" role="status">{formMessage}</p>}</form></section></main>
}

function DonatePage({ t }: { t: Copy }) {
  return <main><PageHero eyebrow="SUPPORT OUR MISSION" title="Help make a compassionate response possible." description="Every contribution should be handled with care, clear accountability and respect for the people it is intended to support." image="/agaseke-weaving.png" alt="Basket weaving as a symbol of shared effort" /><section className="section-space page-width donation-layout"><div><span className="eyebrow">A NOTE ON GIVING</span><h2>Responsible fundraising begins with transparency.</h2><p>AGASEKE Community is proposed and subject to registration approval. Public donation channels are not yet available in this preview. We will publish confirmed, secure ways to give after registration, financial controls and payment arrangements are in place.</p><p>The proposed five-year planning ceiling is $847,458, subject to validation, approval and reconciliation. It is not a current fundraising claim or a confirmed commitment.</p><Link href="/contact" className="button button-green">Discuss support or partnership<ArrowUpRight /></Link></div><aside className="donation-aside"><span className="status-tag">NO PAYMENT PROCESSING</span><h3>What support could help make possible</h3><ul className="editorial-list"><li>Connections to qualified mental health providers</li><li>Targeted assistance for eligible care-related costs</li><li>Family, caregiver and safeguarding support</li><li>Rehabilitation, education and livelihood pathways</li></ul><p>All activities depend on registration, confirmed funding, assessed need and partner capacity.</p></aside></section></main>
}

function AdminPage({ t }: { t: Copy }) {
  return <main className="admin-page"><div className="admin-top"><Link href="/" className="brand"><Image src="/agaseke-logo-source.png" alt="AGASEKE Community" width={54} height={54} /><span className="brand-caption"><strong>AGASEKE</strong><span>CONTENT STUDIO</span></span></Link><span className="status-tag">PREVIEW MODE</span></div><section className="admin-welcome"><span className="eyebrow">ADMINISTRATION · CONCEPT</span><h1>{t.adminPreview}</h1><p>{t.adminNotice}</p></section><div className="admin-warning"><strong>Not ready for live publishing</strong><span>No login, database, file storage or publishing controls are connected. This dashboard is a layout prototype only.</span></div><section className="admin-metrics"><div><span>PUBLIC STORIES</span><strong>0</strong><i>None published</i></div><div><span>CONFIRMED PARTNERS</span><strong>0</strong><i>Section hidden on public site</i></div><div><span>VERIFIED REPORTS</span><strong>0</strong><i>None published</i></div><div><span>DISTRICT COVERAGE</span><strong>0</strong><i>None confirmed</i></div></section><div className="admin-grid"><AdminPanel title="Content & updates" label="Stories, events, notices" /><AdminPanel title="Programs" label="7 programme descriptions" /><AdminPanel title="Impact reporting" label="Targets and verified actuals" /><AdminPanel title="Partners & team" label="Verified profiles only" /><AdminPanel title="Resources" label="Approved public downloads" /><AdminPanel title="Site languages" label="English · Kinyarwanda · French" /></div><Link className="text-link" href="/">Return to public website<ArrowRight /></Link></main>
}

function AdminPanel({ title, label }: { title: string; label: string }) { return <article className="admin-panel"><div><span className="admin-panel-icon">A</span><span className="status-tag">NOT CONNECTED</span></div><h2>{title}</h2><p>{label}</p><button type="button" disabled>Editing unavailable</button></article> }

function FinalCta({ t }: { t: Copy }) { return <section className="final-cta"><div className="page-width final-cta-inner"><span className="eyebrow light">A SHARED FUTURE</span><h2>{t.noOne}</h2><p>{t.cta}</p><div className="hero-actions"><Link href="/donate" className="button button-gold">{t.donate}<ArrowUpRight /></Link><Link href="/get-involved" className="button button-outline-light">{t.involvedTitle}<ArrowRight /></Link></div></div></section> }

function PageHero({ eyebrow, title, description, image, alt }: { eyebrow: string; title: string; description: string; image: string; alt: string }) { return <section className="page-hero"><div className="page-width page-hero-grid"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div><div className="page-hero-image"><Image src={image} alt={alt} fill priority sizes="(max-width: 800px) 100vw, 45vw" className="cover-image" /><span className="image-disclosure">Illustrative image · not a programme photograph</span></div></div></section> }

function InvolveCard({ href, number, title, description }: { href: string; number: string; title: string; description: string }) { return <Link href={href} className="involve-card"><span>{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight aria-hidden="true" /></Link> }

function Footer({ nav, t }: { nav: (typeof navTranslations)[Language]; t: Copy }) {
  return <footer className="site-footer"><div className="page-width footer-main"><div className="footer-brand"><Link href="/" className="brand"><Image src="/agaseke-logo-source.png" alt="AGASEKE Community" width={62} height={62} /><span className="brand-caption"><strong>AGASEKE</strong><span>COMMUNITY</span></span></Link><p>Together We Heal, Grow and Belong.</p><span className="status-tag status-light">PROPOSED ORGANIZATION</span></div><div className="footer-links"><span className="eyebrow light">EXPLORE</span>{links.slice(1, 6).map(([href, key]) => <Link key={href} href={href}>{nav[key]}</Link>)}</div><div className="footer-links"><span className="eyebrow light">CONNECT</span><Link href="/get-involved">{nav.involved}</Link><Link href="/contact">{t.contactUs}</Link><Link href="/donate">{nav.donate}</Link><Link href="/admin">Admin preview</Link></div><div className="footer-address"><span className="eyebrow light">RWANDA</span><p>Burera Village, Ruhengeri Cell<br />Muhoza Sector, Musanze District<br />Northern Province</p><Link href="/about#registration">Registration status<ArrowUpRight /></Link></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} AGASEKE Community · Proposed organization, subject to registration approval.</span><span>Care · Protection · Inclusion · Empowerment</span></div></footer>
}

function NotFound() { return <main className="not-found page-width"><span className="eyebrow">404 — NOT FOUND</span><h1>This page isn’t woven into the site yet.</h1><Link href="/" className="button button-green">Return home<ArrowRight /></Link></main> }
