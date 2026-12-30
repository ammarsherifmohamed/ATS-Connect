import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import Admin from './Admin'
import { JourneyMilestone, Onboarding, Roadmap, SignupProgress, TrackResult, declared, experienceFields, initialJourney, resourceSeed, schools, skillSeed, trackSeed, useBrowserState } from './Journey'
import type { Journey, Skill } from './Journey'
import { NewDashboard, NewLanding } from './Showcase'

type Copy = [string, string]
const Language = createContext(false)
const useText = () => { const en = useContext(Language); return (text: Copy) => text[en ? 1 : 0] }
const tagline: Copy = ['طوّر مهاراتك. اكتشف مستقبلك.', 'Build your skills. Discover your future.']
const glyphs = {
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16 8l-2.5 5.5L8 16l2.5-5.5L16 8z',
  chart: 'M3 3v17h18 M7 15l4-4 3 2 6-7 M16 6h4v4',
  passport: 'M5 3h13a1 1 0 0 1 1 1v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M4 17a2 2 0 0 1 2-2h13 M10 8h4 M10 11h4',
  arrow: 'M4 12h15 M13 6l6 6-6 6',
  external: 'M13 5h6v6 M19 5l-9 9 M19 13v6H5V5h6',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2c5 5 5 15 0 20-5-5-5-15 0-20z',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6 6 18',
  home: 'M3 10l9-7 9 7v10h-6v-6H9v6H3z',
  brief: 'M3 7h18v13H3z M8 7V4h8v3 M3 12a20 20 0 0 0 18 0 M12 11v4',
  route: 'M6 6h11a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h11 M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
  plus: 'M12 5v14 M5 12h14',
  search: 'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0z M15 15l5 5',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5',
  medal: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8 14l-1 7 5-3 5 3-1-7 M10 9l1 1 3-3',
  check: 'M5 12l4 4L19 6',
  exit: 'M10 4H4v16h6 M8 12h13 M16 7l5 5-5 5',
  code: 'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
  book: 'M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',
} as const
type IconName = keyof typeof glyphs
function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[name]} /></svg>
}
const arrow = <Icon name="arrow" size={18} className="rtl:rotate-180" />
const backArrow = <Icon name="arrow" size={18} className="ltr:rotate-180" />
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors'
const primary = `${button} bg-sea text-white hover:bg-navy`
const secondary = `${button} border border-sea bg-white text-sea hover:bg-paper`
const textButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-sea hover:underline'
const panel = 'rounded-2xl border border-line bg-white'
const input = 'min-h-12 w-full rounded-lg border border-[#b4cbd4] bg-white px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-sea'
const shell = 'mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-12'
const link = (page: string) => `#/${page}`
const go = (page: string) => { window.location.hash = link(page) }

function Brand({ inverse = false }: { inverse?: boolean }) {
  return <a href={link('')} dir="ltr" className={`inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-lg font-sans ${inverse ? 'text-white' : 'text-ink'}`} aria-label="ATS Connect">
    <span className={`flex size-10 items-center justify-center rounded-xl ${inverse ? 'bg-white/10' : 'bg-sea'}`}>
      <svg width="25" height="25" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M6 23 13 9l7 14M9 18h8m3-7h7m-3.5-3.5v7" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/><circle cx="25" cy="23" r="2" fill="#90e0ef"/></svg>
    </span>
    <span className="text-[21px] font-semibold tracking-[-.04em]">ATS <span className={inverse ? 'text-soft' : 'text-sea'}>Connect</span></span>
  </a>
}

function HeroArt() {
  return <svg aria-hidden="true" viewBox="0 0 560 416" className="mx-auto block w-full max-w-[556px]" fill="none">
    <defs>
      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="#b5dce6" strokeOpacity=".56"/></pattern>
      <radialGradient id="fade"><stop offset=".48" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="grid-fade"><rect width="560" height="416" fill="url(#fade)"/></mask>
      <linearGradient id="cover" x1="140" y1="62" x2="383" y2="356" gradientUnits="userSpaceOnUse"><stop stopColor="#157d96"/><stop offset="1" stopColor="#0b4560"/></linearGradient>
      <linearGradient id="orbit" x1="50" y1="385" x2="495" y2="53" gradientUnits="userSpaceOnUse"><stop stopColor="#49bed1" stopOpacity=".25"/><stop offset=".55" stopColor="#339eb7"/><stop offset="1" stopColor="#49bed1" stopOpacity=".3"/></linearGradient>
      <filter id="shadow" x="-45%" y="-45%" width="195%" height="220%"><feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#0b4560" floodOpacity=".15"/></filter>
      <clipPath id="coverClip"><rect x="141" y="64" width="244" height="281" rx="19"/></clipPath>
    </defs>
    <rect x="16" y="8" width="528" height="400" fill="url(#grid)" mask="url(#grid-fade)"/>
    <circle cx="272" cy="206" r="157" stroke="#c0e1e9"/>
    <circle cx="272" cy="206" r="179" stroke="#c3e3eb" strokeDasharray="3 6"/>
    <path d="M57 292C92 177 375 58 485 101c110 43-115 238-327 228-75-4-106-20-101-37Z" stroke="url(#orbit)" strokeWidth="1.4"/>
    <path d="M78 99h22m-11-11v22M466 63h15m-7.5-7.5v15M449 348h23m-11.5-11.5v23M99 357h14m-7-7v14" stroke="#48a8bc" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="121" cy="141" r="4" fill="#48cae4"/><circle cx="417" cy="86" r="4" fill="#48cae4"/><circle cx="402" cy="344" r="4" fill="#168aad"/><circle cx="67" cy="245" r="3" fill="#168aad"/><circle cx="499" cy="272" r="4" fill="#48cae4"/>
    <g transform="rotate(-10 263 204)" filter="url(#shadow)">
      <rect x="150" y="77" width="241" height="276" rx="18" fill="#d6edf2" stroke="#7ebaca"/>
      <path d="M160 345h209a15 15 0 0 0 11-4" stroke="#86bdcb"/>
      <rect x="141" y="64" width="244" height="281" rx="19" fill="url(#cover)"/>
      <g clipPath="url(#coverClip)" opacity=".39" stroke="#75d1e2">
        <circle cx="345" cy="272" r="100"/><circle cx="345" cy="272" r="78"/><circle cx="345" cy="272" r="57"/><path d="M245 272h200m-100-100v200m-70-170 140 140m0-140L275 342"/>
      </g>
      <rect x="154" y="77" width="218" height="254" rx="13" stroke="#92d6e3" strokeOpacity=".53"/>
      <path d="M167 64v281" stroke="#90e0ef" strokeOpacity=".46"/>
      <g transform="translate(195 97)">
        <circle cx="54" cy="39" r="35" stroke="#91dbe8"/><circle cx="54" cy="39" r="28" stroke="#91dbe8" strokeDasharray="2 4"/>
        <path d="m67 25-7 20-20 8 8-20 19-8Z" fill="#90e0ef"/><path d="m48 33 12 12-20 8 8-20Z" fill="#fff"/><circle cx="54" cy="39" r="3" fill="#126782"/>
        <path d="M54 0v8m0 62v8M15 39h8m62 0h8" stroke="#a5e7f1" strokeLinecap="round"/>
      </g>
      <text x="249" y="211" textAnchor="middle" fill="#fff" fontFamily="IBM Plex Sans, sans-serif" fontSize="20" fontWeight="600" letterSpacing="3">SKILLS</text>
      <text x="249" y="236" textAnchor="middle" fill="#bcecf4" fontFamily="IBM Plex Sans, sans-serif" fontSize="13" fontWeight="500" letterSpacing="3.6">PASSPORT</text>
      <path d="M222 259h54" stroke="#8dddea" strokeLinecap="round"/>
      <path d="M191 303h38m-38 7h23" stroke="#91dbe8" strokeOpacity=".7" strokeLinecap="round"/>
    </g>
    <g transform="translate(333 116) rotate(8 73 45)" filter="url(#shadow)">
      <rect width="146" height="86" rx="13" fill="#fff" stroke="#c2e2e9"/>
      <rect x="13" y="13" width="31" height="31" rx="8" fill="#def5f8"/>
      <path d="M21 35l6-6 4 2 6-9m-6 0h6v6" stroke="#126782" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M56 24h55m-55 11h35" stroke="#b2d6df" strokeWidth="4" strokeLinecap="round"/>
      <rect x="14" y="60" width="118" height="7" rx="3.5" fill="#e0f2f6"/><rect x="14" y="60" width="79" height="7" rx="3.5" fill="#48cae4"/>
    </g>
    <g transform="translate(65 248) rotate(-7 72 36)" filter="url(#shadow)">
      <rect width="146" height="70" rx="13" fill="#fff" stroke="#c2e2e9"/>
      <rect x="13" y="14" width="42" height="42" rx="11" fill="#def5f8"/>
      <circle cx="34" cy="32" r="8" stroke="#126782" strokeWidth="1.6"/><path d="m29 39-2 9 7-4 7 4-2-9m-8-7 2 2 4-4" stroke="#126782" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M67 29h56m-56 13h38" stroke="#b2d6df" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <g transform="translate(390 264) rotate(10 28 28)" filter="url(#shadow)"><rect width="55" height="55" rx="14" fill="#caf0f8" stroke="#a4dce7"/><path d="M28 12l3.6 11.4L43 27l-11.4 3.6L28 42l-3.6-11.4L13 27l11.4-3.6L28 12Z" fill="#126782"/><circle cx="41" cy="13" r="2" fill="#168aad"/></g>
    <path d="M243 389h72m-63 7h54" stroke="#b6dce6" strokeLinecap="round" strokeDasharray="2 5"/>
  </svg>
}

const features: { icon: IconName; name: Copy; desc: Copy; page: string }[] = [
  { icon: 'compass', name: ['اكتشف الفرص', 'Discover opportunities'], desc: ['تدريبات ومنح ودورات تناسب تخصصك واهتماماتك.', 'Internships, scholarships and courses suited to your interests.'], page: 'opportunities' },
  { icon: 'chart', name: ['تابع تقدّمك', 'Track your progress'], desc: ['سجّل تطبيقاتك العملية وتابع تطوّر مهاراتك خطوة بخطوة.', 'Log practical work and follow your skills as they grow.'], page: 'progress' },
  { icon: 'passport', name: ['ابنِ جواز مهاراتك', 'Build your Skills Passport'], desc: ['اجمع مهاراتك ومشروعاتك وشهاداتك في مكان واحد.', 'Keep your skills, projects and certificates in one place.'], page: 'passport' },
]

const nav: { page: string; name: Copy; icon: IconName }[] = [
  { page: 'dashboard', name: ['لوحة الطالب', 'Dashboard'], icon: 'home' },
  { page: 'opportunities', name: ['الفرص', 'Opportunities'], icon: 'compass' },
  { page: 'passport', name: ['جواز المهارات', 'Skills Passport'], icon: 'passport' },
  { page: 'progress', name: ['التقدّم العملي', 'Practical progress'], icon: 'chart' },
  { page: 'careers', name: ['المسارات المهنية', 'Career paths'], icon: 'route' },
  { page: 'recommendations', name: ['التوصيات', 'Recommendations'], icon: 'spark' },
  { page: 'profile', name: ['الملف الشخصي', 'Profile'], icon: 'user' },
  { page: 'roadmap', name: ['خريطة التعلّم', 'Learning roadmap'], icon: 'route' },
  { page: 'onboarding', name: ['إعداد رحلتك', 'Set up your journey'], icon: 'spark' },
]

function Header({ en, switchLang, page, student, menu, toggleMenu }: { en: boolean; switchLang: () => void; page: string; student: boolean; menu: boolean; toggleMenu: () => void }) {
  const t = useText()
  return <header className="relative z-10 border-b border-line bg-white">
    <div className={`${shell} flex min-h-[76px] flex-wrap items-center justify-between gap-x-3 md:gap-x-6`}>
      <Brand />
      {!student && <nav aria-label={t(['التنقل الرئيسي', 'Main navigation'])} className="hidden items-center gap-8 md:flex">
        {[{ key: '', title: ['الرئيسية', 'Home'] as Copy }, { key: 'opportunities', title: nav[1].name }, { key: 'dashboard', title: nav[0].name }, { key: 'admin', title: ['الإدارة', 'Admin'] as Copy }].map(item => <a key={item.key} href={link(item.key)} aria-current={page === item.key ? 'page' : undefined} className={`relative flex min-h-[76px] items-center text-sm font-semibold ${page === item.key ? 'text-sea after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-current' : 'text-muted hover:text-sea'}`}>{t(item.title)}</a>)}
      </nav>}
      <div className="flex items-center gap-2 sm:gap-5">
        <button onClick={switchLang} aria-label={en ? 'التبديل إلى العربية' : 'Switch to English'} className="flex min-h-11 items-center gap-2 rounded-lg px-1.5 text-sm font-semibold text-sea hover:bg-paper"><Icon name="globe" size={18}/><span lang={en ? 'ar' : 'en'}>{en ? 'العربية' : 'EN'}</span></button>
        {!student && <a className={`${button} hidden border border-line text-sea hover:bg-paper sm:inline-flex`} href={link('login')}>{t(['تسجيل الدخول', 'Log in'])}</a>}
        <button className="flex size-11 items-center justify-center rounded-lg text-sea hover:bg-paper md:hidden" aria-label={t(['القائمة', 'Menu'])} aria-expanded={menu} aria-controls="mobile-nav" onClick={toggleMenu}><Icon name={menu ? 'close' : 'menu'}/></button>
        {student && <a href={link('profile')} aria-label={t(nav[6].name)} className="hidden size-11 items-center justify-center rounded-full bg-foam text-sea md:flex"><Icon name="user"/></a>}
      </div>
    </div>
    {menu && <nav id="mobile-nav" aria-label={t(['التنقل الرئيسي', 'Main navigation'])} className="absolute inset-x-0 top-full grid border-b border-line bg-white px-6 py-3 shadow-sm md:hidden">
      {(student ? nav : [{ page: '', name: ['الرئيسية', 'Home'] as Copy }, nav[1], nav[0], { page: 'admin', name: ['الإدارة', 'Admin'] as Copy }, { page: 'login', name: ['تسجيل الدخول', 'Log in'] as Copy }]).map(item => <a onClick={toggleMenu} aria-current={page === item.page ? 'page' : undefined} key={item.page} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold ${page === item.page ? 'bg-foam text-navy' : 'text-muted hover:bg-paper'}`} href={link(item.page)}>{t(item.name)}</a>)}
    </nav>}
  </header>
}

function Landing() {
  const t = useText()
  return <main id="main">
    <section className="relative isolate overflow-hidden border-b border-[#d9edf2] bg-[#edf8fb]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_39%,#d9f1f7_0%,transparent_62%)]" />
      <div className={`${shell} grid items-center gap-4 pb-4 pt-12 md:min-h-[500px] md:grid-cols-[1.03fr_1fr] md:gap-8 md:py-8 lg:min-h-[524px]`}>
        <div className="relative z-1 py-1 md:py-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b7dee7] bg-white/65 px-3 py-1.5 text-sm font-semibold text-sea"><span className="size-2 rounded-full bg-wave" />{t(tagline)}</div>
          <h1 className="max-w-[650px] text-[clamp(2.125rem,4.35vw,4rem)] font-bold leading-[1.21] tracking-[-.035em] rtl:tracking-normal">{t(['منصة طلاب التكنولوجيا', 'The platform for Applied Technology'])}<br className="hidden lg:block"/>{' '}<span className="text-sea">{t(['التطبيقية في مصر', 'students in Egypt'])}</span></h1>
          <p className="mt-5 max-w-[510px] text-base leading-8 text-muted md:text-xl">{t(['اكتشف الفرص، تابع مهاراتك، واجمع إنجازاتك في مكان واحد.', 'Discover opportunities, track your skills, and keep your achievements in one place.'])}</p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
            <a className={`${primary} gap-3`} href={link('register')}>{t(['ابدأ دلوقتي', 'Get started'])}{arrow}</a>
            <a className={secondary} href={link('opportunities')}>{t(['تصفح الفرص', 'Browse opportunities'])}</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
    <section aria-label={t(['مميزات المنصة', 'Platform features'])} className={`${shell} grid gap-4 py-8 md:grid-cols-3 md:gap-5 md:py-10`}>
      {features.map(item => <a key={item.page} href={link(item.page)} className={`${panel} group relative block p-5 transition-colors hover:border-current md:p-6`}>
        <div className="flex items-center justify-between gap-4"><span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#e6f6f9] text-sea"><Icon name={item.icon} size={23}/></span><span className="text-sea">{arrow}</span></div>
        <h2 className="mt-3 text-lg font-bold">{t(item.name)}</h2><p className="mt-1.5 text-sm leading-6 text-muted">{t(item.desc)}</p>
      </a>)}
    </section>
    <footer className="border-t border-line bg-paper"><div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4`}><Brand/><p className="text-sm text-muted">{t(tagline)}</p></div></footer>
  </main>
}

const types: Copy[] = [['تدريب عملي', 'Internship'], ['منحة', 'Scholarship'], ['دورة', 'Course'], ['تدريب مهني', 'Training']]
const specialties: Copy[] = [['تكنولوجيا المعلومات', 'Information Technology'], ['الميكاترونكس', 'Mechatronics'], ['الإلكترونيات', 'Electronics']]
const years: Copy[] = [['الصف الأول', 'Year 1'], ['الصف الثاني', 'Year 2'], ['الصف الثالث', 'Year 3']]
const levels: Copy[] = [['مبتدئ', 'Beginner'], ['متوسط', 'Intermediate'], ['متقدم', 'Advanced']]
const dayOffset = (offset: number) => { const d = new Date(); d.setDate(d.getDate() + offset); return d }
const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const localDate = (value: string | Date) => typeof value === 'string' ? new Date(`${value}T12:00:00`) : value
function useDate() { const en = useContext(Language); return (date: string | Date) => new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }).format(localDate(date)) }

type Opportunity = { id: string; title: Copy; desc: Copy; type: number; spec: number; year: number; days: number; provider: string; url: string }
const opportunities: Opportunity[] = [
  { id: 'web', title: ['أساسيات تطوير الويب', 'Web development foundations'], desc: ['تعلّم بناء صفحات ويب باستخدام HTML وCSS من خلال تمارين عملية.', 'Build web pages with HTML and CSS through hands-on exercises.'], type: 2, spec: 0, year: 1, days: 21, provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/' },
  { id: 'network', title: ['مقدمة في الشبكات', 'Introduction to networking'], desc: ['تعرّف على أساسيات الشبكات وأنواعها وتدرّب على إعداد شبكة بسيطة.', 'Explore network fundamentals and practice setting up a simple network.'], type: 3, spec: 0, year: 1, days: 30, provider: 'Cisco Networking Academy', url: 'https://www.netacad.com/' },
  { id: 'skills', title: ['منحة مهارات رقمية', 'Digital skills scholarship'], desc: ['مسار تعلّم لتطوير المهارات الرقمية وإعداد مشروع تطبيقي.', 'A learning track for developing digital skills and completing a practical project.'], type: 1, spec: 0, year: 1, days: 14, provider: 'Mahara-Tech', url: 'https://maharatech.gov.eg/' },
  { id: 'automation', title: ['تدريب في الأتمتة الصناعية', 'Industrial automation internship'], desc: ['تعرّف على تطبيقات التحكم الآلي في بيئة صناعية.', 'Explore automated control in an industrial setting.'], type: 0, spec: 1, year: 2, days: 36, provider: 'Siemens', url: 'https://www.siemens.com/global/en/company/jobs.html' },
  { id: 'circuits', title: ['مبادئ الدوائر الإلكترونية', 'Electronic circuit basics'], desc: ['جرّب تصميم دوائر بسيطة وفهم مكوّناتها في بيئة محاكاة.', 'Design simple circuits and explore their components in a simulator.'], type: 2, spec: 2, year: 0, days: -8, provider: 'Tinkercad', url: 'https://www.tinkercad.com/circuits' },
  { id: 'design', title: ['التصميم ثلاثي الأبعاد', '3D design fundamentals'], desc: ['نمذج أجزاء ميكانيكية بسيطة باستخدام أدوات التصميم ثلاثي الأبعاد.', 'Model simple mechanical parts with 3D design tools.'], type: 3, spec: 1, year: 1, days: 45, provider: 'Autodesk', url: 'https://www.autodesk.com/education/home' },
  { id: 'python', title: ['مقدمة في بايثون', 'Introduction to Python'], desc: ['اكتب برامج صغيرة وتدرّب على المتغيّرات والحلقات والدوال.', 'Write short programs and practice variables, loops and functions.'], type: 2, spec: 0, year: 0, days: 56, provider: 'Python.org', url: 'https://www.python.org/about/gettingstarted/' },
]

type Profile = { name: string; school: string; email: string; spec: string; year: string; bio: string }
const demo: Profile = { name: '', school: '', email: '', spec: '0', year: '1', bio: '' }
const demoName: Copy = ['نور أحمد', 'Nour Ahmed']
const demoSchool: Copy = ['مدرسة التكنولوجيا التطبيقية', 'Applied Technology School']
type Entry = { id: string; name: string; date: string; note: string; hours: number }
type Project = { id: string; name: string; desc: string; date: string; url: string }
const sampleSkills: { name: Copy; level: number }[] = [{ name: ['HTML وCSS', 'HTML & CSS'], level: 1 }, { name: ['أساسيات الشبكات', 'Networking basics'], level: 0 }, { name: ['حل المشكلات', 'Problem solving'], level: 1 }]
const sampleAchievements: { name: Copy; desc: Copy; days: number }[] = [{ name: ['أول صفحة ويب', 'First web page'], desc: ['مشروع عملي', 'Practical project'], days: -4 }, { name: ['إتمام ورشة أساسيات الشبكات', 'Networking workshop completed'], desc: ['شهادة مشاركة', 'Certificate of participation'], days: -12 }]

function Heading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4 md:mb-8"><div><h1 className="text-3xl font-bold tracking-tight md:text-[40px]">{title}</h1>{subtitle && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted md:text-base">{subtitle}</p>}</div>{action}</div>
}
function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4"><h2 className="text-xl font-bold">{title}</h2>{action}</div>
}
function Badge({ children, expired = false }: { children: ReactNode; expired?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${expired ? 'bg-[#f7eae5] text-[#823b2b]' : 'bg-[#e2f5f8] text-[#0b5065]'}`}>{children}</span>
}
function Empty({ text, action }: { text: string; action?: ReactNode }) {
  return <div className={`${panel} flex flex-col items-center gap-3 p-8 text-center`}><span className="grid size-12 place-items-center rounded-xl bg-paper text-sea"><Icon name="search" /></span><p className="text-sm text-muted">{text}</p>{action}</div>
}
function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="grid gap-2 text-sm font-semibold">{label}{children}</label> }
function IndexSelect({ name, options, value, change, all }: { name: string; options: Copy[]; value?: string; change?: (s: string) => void; all?: string }) {
  const t = useText()
  return <select name={name} className={input} {...(change ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => change(e.target.value) } : { defaultValue: value })}>{all && <option value="">{all}</option>}{options.map((o, i) => <option key={i} value={i}>{t(o)}</option>)}</select>
}
function FormFrame({ title, back, children }: { title: string; back: string; children: ReactNode }) {
  const t = useText()
  return <div className="max-w-2xl"><a href={link(back)} className={`${textButton} mb-2`}>{backArrow}{t(['رجوع', 'Back'])}</a><Heading title={title}/><div className={`${panel} p-5 md:p-8`}>{children}</div></div>
}
function Status({ error, children }: { error?: boolean; children: ReactNode }) {
  return <p role={error ? 'alert' : 'status'} className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${error ? 'border-[#e6b9ab] bg-[#fff1ec] text-[#823b2b]' : 'border-[#addde6] bg-[#e9f8fb] text-navy'}`}>{!error && <Icon name="check" size={17}/>} {children}</p>
}

function OpportunityCard({ item, reason }: { item: Opportunity; reason?: string }) {
  const t = useText(), date = useDate()
  return <article className={`${panel} flex min-w-0 flex-col p-5`}>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><span className="grid size-10 place-items-center rounded-lg bg-paper text-sea"><Icon name={(['brief', 'medal', 'book', 'chart'] as const)[item.type]} /></span><Badge expired={item.days < 0}><span className={`size-1.5 rounded-full ${item.days < 0 ? 'bg-[#a34b36]' : 'bg-current'}`}/>{item.days < 0 ? t(['منتهية', 'Expired']) : t(['متاحة', 'Active'])}</Badge></div>
    <p className="text-sm font-semibold text-sea">{t(types[item.type])}</p>
    <h2 className="mt-1 text-lg font-bold leading-7">{t(item.title)}</h2><p dir="auto" className="mt-1 w-fit text-sm text-muted">{item.provider}</p>
    {reason && <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-sm leading-6 text-navy">{reason}</p>}
    <div className="mt-auto pt-4"><div className="flex flex-wrap items-center gap-2 border-t border-line pt-3 text-sm text-muted"><Icon name="calendar" size={16}/>{t(['آخر موعد:', 'Deadline:'])} <time dateTime={isoDate(dayOffset(item.days))}>{date(dayOffset(item.days))}</time></div><a href={link(`opportunity/${item.id}`)} className={`${textButton} mt-1`}>{t(['عرض التفاصيل', 'View details'])}{arrow}</a></div>
  </article>
}

function Opportunities() {
  const t = useText()
  const [q, setQ] = useState('')
  const [filters, setFilters] = useState(['', '', '', ''])
  const [pg, setPg] = useState(1)
  const all = t(['الكل', 'All'])
  const result = opportunities.filter(o => [...o.title, o.provider, ...o.desc].join(' ').toLowerCase().includes(q.trim().toLowerCase()) && [o.type, o.spec, o.year, o.days < 0 ? 1 : 0].every((v, i) => !filters[i] || filters[i] === String(v)))
  const pages = Math.ceil(result.length / 6)
  const reset = () => { setQ(''); setFilters(['', '', '', '']); setPg(1) }
  return <><Heading title={t(nav[1].name)} subtitle={t(['استكشف التدريبات والمنح والدورات المناسبة لك.', 'Explore internships, scholarships, courses and training.'])}/>
    <div className={`${panel} mb-5 grid gap-4 p-4 md:p-5`}>
      <div className="relative"><Icon name="search" className="absolute start-3 top-3.5 text-muted"/><input aria-label={t(['ابحث عن فرصة', 'Search opportunities'])} className={`${input} ps-10`} type="search" placeholder={t(['ابحث باسم الفرصة أو الجهة', 'Search by opportunity or provider'])} value={q} onChange={e => { setQ(e.target.value); setPg(1) }}/></div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{([['النوع', 'Type'], ['التخصص', 'Specialization'], ['الصف الدراسي', 'Academic year'], ['الحالة', 'Status']] as Copy[]).map((label, i) => <Field key={i} label={t(label)}><IndexSelect name={`filter${i}`} options={[types, specialties, years, [['متاحة', 'Active'], ['منتهية', 'Expired']] as Copy[]][i]} all={all} value={filters[i]} change={value => { setFilters(filters.map((f, j) => i === j ? value : f)); setPg(1) }}/></Field>)}</div>
    </div>
    <div className="mb-3 flex items-center justify-between gap-4"><p role="status" className="text-sm text-muted">{result.length} {t(['نتائج', 'results'])}</p>{(q || filters.some(Boolean)) && <button className={textButton} onClick={reset}>{t(['مسح الفلاتر', 'Clear filters'])}</button>}</div>
    {result.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{result.slice((pg - 1) * 6, pg * 6).map(o => <OpportunityCard key={o.id} item={o}/>)}</div> : <Empty text={t(['لا توجد فرص تطابق البحث.', 'No opportunities match your search.'])} action={<button className={secondary} onClick={reset}>{t(['مسح الفلاتر', 'Clear filters'])}</button>}/>}
    {pages > 1 && <nav aria-label={t(['صفحات النتائج', 'Results pages'])} className="mt-6 flex justify-center gap-2">{Array.from({ length: pages }, (_, i) => <button key={i} aria-label={`${t(['صفحة', 'Page'])} ${i + 1}`} aria-current={pg === i + 1 ? 'page' : undefined} onClick={() => setPg(i + 1)} className={`size-11 rounded-lg border text-sm font-semibold ${pg === i + 1 ? 'border-sea bg-sea text-white' : 'border-line bg-white text-sea'}`}>{i + 1}</button>)}</nav>}
  </>
}

function OpportunityDetails({ item }: { item: Opportunity }) {
  const t = useText(), date = useDate()
  return <FormFrame title={t(item.title)} back="opportunities"><div className="grid gap-6">
    <div className="flex gap-2"><Badge>{t(types[item.type])}</Badge><Badge expired={item.days < 0}>{item.days < 0 ? t(['منتهية', 'Expired']) : t(['متاحة', 'Active'])}</Badge></div>
    <div><h2 className="mb-2 text-lg font-semibold">{t(['عن الفرصة', 'About the opportunity'])}</h2><p className="leading-7 text-muted">{t(item.desc)}</p></div>
    <div><h2 className="mb-2 text-lg font-semibold">{t(['شروط الأهلية', 'Eligibility'])}</h2><p className="text-muted">{t(specialties[item.spec])} · {t(years[item.year])}</p></div>
    <dl className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2"><div><dt className="text-sm font-semibold">{t(['الجهة المقدّمة', 'Provider'])}</dt><dd dir="auto" className="mt-1 w-fit text-muted">{item.provider}</dd></div><div><dt className="text-sm font-semibold">{t(['آخر موعد للتقديم', 'Application deadline'])}</dt><dd className="mt-1 text-muted">{date(dayOffset(item.days))}</dd></div></dl>
    <div><a className={primary} href={item.url} target="_blank" rel="noreferrer">{item.days < 0 ? t(['زيارة موقع الجهة', 'Visit provider website']) : t(['التقديم عبر موقع الجهة', 'Apply on provider website'])}<Icon name="external" size={17}/></a><p className="mt-2 text-sm text-muted">{t(['بيانات الفرصة توضيحية. تحقّق من التفاصيل لدى الجهة.', 'Sample listing. Confirm details with the provider.'])}</p></div>
  </div></FormFrame>
}

function Dashboard({ profile, projects, entries, journeyCounts }: { profile: Profile; projects: Project[]; entries: Entry[]; journeyCounts?: { skills: number; projects: number } }) {
  const t = useText(), date = useDate()
  const completion = Math.round([profile.name || t(demoName), profile.school || t(demoSchool), profile.spec, profile.year, profile.email, profile.bio].filter(Boolean).length / 6 * 100)
  const metrics: { value: number; label: Copy; icon: IconName }[] = [
    { value: journeyCounts?.skills ?? sampleSkills.length, label: ['المهارات', 'Skills'], icon: 'spark' },
    { value: projects.length + 1 + (journeyCounts?.projects ?? 0), label: ['المشروعات', 'Projects'], icon: 'code' },
    { value: entries.reduce((total, entry) => total + entry.hours, 0), label: ['ساعات التطبيق', 'Practice hours'], icon: 'chart' },
  ]
  const relevant = getRelevant(profile).slice(0, 3)
  return <>
    <section className="relative isolate mb-6 overflow-hidden rounded-2xl border border-[#c8e7ef] bg-[#eaf7fa] p-5 md:p-8">
      <svg aria-hidden="true" viewBox="0 0 200 160" className="pointer-events-none absolute -end-8 -top-2 -z-10 hidden h-48 w-64 text-[#b4dce6] md:block" fill="none" stroke="currentColor"><circle cx="128" cy="75" r="50"/><circle cx="128" cy="75" r="68"/><circle cx="128" cy="75" r="88" strokeDasharray="4 5"/><path d="M40 75h175M128-13v176m-35-52 22-50 48-22-22 50-48 22Z"/><circle cx="60" cy="75" r="4" fill="currentColor"/></svg>
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sea"><Icon name="home" size={16}/>{t(nav[0].name)}</div>
      <h1 className="text-3xl font-bold md:text-[40px]">{t(['أهلاً،', 'Welcome,'])} {profile.name || t(demoName)}</h1>
      <p className="mt-2 text-sm text-muted md:text-base">{t(specialties[Number(profile.spec)])} · {t(years[Number(profile.year)])}</p>
    </section>
    <div className="mb-7 grid items-stretch gap-4 lg:grid-cols-[.85fr_1.15fr]">
      <section className={`${panel} p-5`}>
        <SectionTitle title={t(['اكتمال الملف', 'Profile completion'])}/>
        <div className="mb-2 flex items-end justify-between gap-2"><span className="text-sm text-muted">{t(['بياناتك الدراسية والشخصية', 'Your school and personal details'])}</span><strong dir="ltr" className="text-xl text-sea">{completion}%</strong></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#e3f3f7]" role="progressbar" aria-label={t(['اكتمال الملف', 'Profile completion'])} aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-progress" style={{ width: `${completion}%` }}/></div>
        <a className={`${textButton} mt-2`} href={link('profile/edit')}>{t(['تحديث الملف', 'Update profile'])}{arrow}</a>
      </section>
      <section className={`${panel} p-5`}>
        <SectionTitle title={t(['لمحة عن تقدّمك', 'Progress snapshot'])}/>
        <dl className="grid grid-cols-3 gap-2 md:gap-3">{metrics.map(m => <div key={m.icon} className="rounded-xl bg-paper px-2 py-3 sm:px-3"><Icon name={m.icon} size={17} className="mb-2 text-sea"/><dt className="text-sm leading-5 text-muted">{t(m.label)}</dt><dd className="mt-1 text-xl font-bold text-ink">{m.value}</dd></div>)}</dl>
      </section>
    </div>
    <section className="mb-7">
      <SectionTitle title={t(['الإنجازات الأخيرة', 'Recent achievements'])} action={<a className={textButton} href={link('passport/achievements')}>{t(nav[2].name)}{arrow}</a>}/>
      <div className={`${panel} divide-y divide-line px-4 md:px-5`}>{sampleAchievements.map(a => <div key={a.days} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3"><span className="grid size-9 place-items-center rounded-lg bg-paper text-sea"><Icon name="medal" size={18}/></span><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{t(a.name)}</h3><p className="text-sm text-muted">{t(a.desc)}</p></div><time className="text-sm text-muted" dateTime={isoDate(dayOffset(a.days))}>{date(dayOffset(a.days))}</time></div>)}</div>
    </section>
    <section><SectionTitle title={t(['فرص مناسبة لك', 'Opportunities for you'])} action={<a className={textButton} href={link('opportunities')}>{t(['كل الفرص', 'All opportunities'])}{arrow}</a>}/><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{relevant.map(o => <OpportunityCard key={o.id} item={o}/>)}</div></section>
  </>
}

const passportTabs: { key: string; name: Copy }[] = [
  { key: 'skills', name: ['المهارات', 'Skills'] }, { key: 'projects', name: ['المشروعات', 'Projects'] }, { key: 'certificates', name: ['الشهادات', 'Certificates'] }, { key: 'achievements', name: ['الإنجازات', 'Achievements'] },
]
function Passport({ tab, projects, data, skills }: { tab: string; projects: Project[]; data: Journey; skills: Skill[] }) {
  const t = useText(), date = useDate(), en = useContext(Language)
  const tabs = data.finished && data.training ? [...passportTabs, { key: 'training', name: ['التدريب', 'Training'] as Copy }] : passportTabs
  const current = tabs.some(x => x.key === tab) ? tab : 'skills'
  const declaredSkills = skills.filter(s => s.id in data.skills)
  const experience = data.finished ? experienceFields.find(f => ({ projects: 'project', certificates: 'certificate', training: 'training' }[current]) === f.key && data[f.key]) : undefined
  const sample = { title: t(['صفحة تعريفية متجاوبة', 'Responsive profile page']), desc: t(['صفحة شخصية بسيطة باستخدام HTML وCSS.', 'A simple personal page built with HTML and CSS.']), day: isoDate(dayOffset(-4)) }
  return <><Heading title={t(nav[2].name)} subtitle={t(['مهاراتك ومشروعاتك وشهاداتك وإنجازاتك.', 'Your skills, projects, certificates and achievements.'])} action={current === 'projects' && <a className={primary} href={link('project/new')}><Icon name="plus"/>{t(['إضافة مشروع', 'Add project'])}</a>}/>
    <div role="tablist" aria-label={t(nav[2].name)} className="mb-5 flex flex-wrap gap-1 rounded-xl border border-line bg-white p-1.5 sm:gap-2">
      {tabs.map(({ key, name }, i) => <button key={key} id={`tab-${key}`} role="tab" aria-selected={current === key} aria-controls="passport-panel" tabIndex={current === key ? 0 : -1} className={`min-h-11 rounded-lg px-2 text-sm font-semibold sm:px-5 ${current === key ? 'bg-foam text-navy' : 'text-muted hover:bg-paper'}`} onClick={() => go(`passport/${key}`)} onKeyDown={e => {
        const delta = e.key === 'ArrowRight' ? (en ? 1 : -1) : e.key === 'ArrowLeft' ? (en ? -1 : 1) : 0
        if (!delta && e.key !== 'Home' && e.key !== 'End') return
        e.preventDefault()
        const next = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + delta + tabs.length) % tabs.length].key
        go(`passport/${next}`); document.getElementById(`tab-${next}`)?.focus()
      }}>{t(name)}</button>)}
    </div>
    <div role="tabpanel" id="passport-panel" aria-labelledby={`tab-${current}`} tabIndex={0}>
      {experience && <article className={`${panel} mb-4 p-5`}><p className="text-sm font-semibold text-sea">{t(experience.title)}</p><h2 dir="auto" className="my-2 w-fit max-w-full break-words text-lg font-bold">{data[experience.key]}</h2><Badge>{t(declared)}</Badge></article>}
      {current === 'skills' && (data.finished ? declaredSkills.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{declaredSkills.map(s => <article key={s.id} className={`${panel} p-5`}><span className="mb-4 grid size-10 place-items-center rounded-lg bg-paper text-sea"><Icon name={s.tool ? 'code' : 'spark'}/></span><h2 className="mb-2 font-semibold">{t(s.name)}</h2><div className="flex flex-wrap gap-2"><Badge>{t(levels[Number(data.skills[s.id])])}</Badge><Badge>{t(declared)}</Badge></div></article>)}</div> : <Empty text={t(['لم تضف مهارات بعد.', 'No skills added yet.'])} action={<a href={link('onboarding')} className={secondary}>{t(['تعديل الإجابات', 'Edit answers'])}</a>}/> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{sampleSkills.map((s, i) => <article key={i} className={`${panel} p-5`}><span className="mb-4 grid size-10 place-items-center rounded-lg bg-paper text-sea"><Icon name={i === 0 ? 'code' : 'spark'}/></span><h2 className="mb-2 font-semibold">{t(s.name)}</h2><Badge>{t(levels[s.level])}</Badge></article>)}</div>)}
      {current === 'projects' && <div className="grid gap-4 sm:grid-cols-2">{[...projects, { id: 'sample', name: sample.title, desc: sample.desc, date: sample.day, url: '' }].map(p => <article key={p.id} className={`${panel} min-w-0 p-5`}><h2 className="break-words text-lg font-semibold">{p.name}</h2><p className="mt-2 break-words text-sm leading-6 text-muted">{p.desc}</p><time className="mt-3 block text-sm text-muted" dateTime={p.date}>{date(p.date)}</time>{p.url && <a href={p.url} target="_blank" rel="noreferrer" className={textButton}>{t(['رابط المشروع', 'Project link'])}<Icon name="external" size={16}/></a>}</article>)}</div>}
      {(current === 'achievements' || current === 'certificates') && <div className="grid gap-4 sm:grid-cols-2">{(current === 'achievements' ? sampleAchievements : sampleAchievements.slice(1)).map(a => <article key={a.days} className={`${panel} flex items-start gap-3 p-5`}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper text-sea"><Icon name="medal"/></span><div><h2 className="font-semibold">{t(a.name)}</h2><p className="mt-1 text-sm text-muted">{date(dayOffset(a.days))}</p></div></article>)}</div>}
    </div>
  </>
}

const getValue = (fd: FormData, name: string) => String(fd.get(name) ?? '').trim()
function ProjectForm({ save }: { save: (p: Project) => void }) {
  const t = useText(), [error, setError] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget), url = getValue(fd, 'url'), name = getValue(fd, 'name'), desc = getValue(fd, 'desc')
    if (!name || !desc || (url && !/^https?:\/\//i.test(url))) { setError(true); return }
    save({ id: crypto.randomUUID(), name, desc, date: getValue(fd, 'date'), url })
  }
  return <FormFrame title={t(['إضافة مشروع', 'Add project'])} back="passport/projects"><form className="grid gap-5" onSubmit={submit}>
    {error && <Status error>{t(['أدخل اسم المشروع ووصفه، واستخدم رابط HTTP أو HTTPS.', 'Enter a project name and description, and use an HTTP or HTTPS link.'])}</Status>}
    <Field label={t(['اسم المشروع', 'Project name'])}><input className={input} name="name" required maxLength={100}/></Field>
    <Field label={t(['وصف المشروع', 'Project description'])}><textarea className={input} name="desc" rows={4} required maxLength={600}/></Field>
    <Field label={t(['تاريخ الإنجاز', 'Completion date'])}><input className={input} name="date" type="date" required defaultValue={isoDate(new Date())} max={isoDate(new Date())}/></Field>
    <Field label={t(['رابط المشروع (اختياري)', 'Project URL (optional)'])}><input className={input} name="url" dir="ltr" type="url" placeholder="https://"/></Field>
    <div><button className={primary}>{t(['حفظ المشروع', 'Save project'])}</button></div>
  </form></FormFrame>
}
function Progress({ entries }: { entries: Entry[] }) {
  const t = useText(), date = useDate()
  return <><Heading title={t(nav[3].name)} subtitle={t(['سجّل الأنشطة العملية وساعات التدريب.', 'Log practice activities and training hours.'])} action={<a className={primary} href={link('progress/new')}><Icon name="plus"/>{t(['إضافة نشاط', 'Add entry'])}</a>}/>
    {entries.length ? <div className="grid gap-3">{[...entries].sort((a, b) => b.date.localeCompare(a.date)).map(entry => <article key={entry.id} className={`${panel} flex items-start gap-4 p-5`}><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-paper text-sea"><Icon name="chart"/></span><div className="min-w-0 flex-1"><h2 className="break-words font-semibold">{entry.name}</h2><p className="mt-1 text-sm text-muted">{date(entry.date)} · {entry.hours} {t(['ساعة', 'h'])}</p>{entry.note && <p className="mt-2 break-words text-sm leading-6 text-muted">{entry.note}</p>}</div></article>)}</div> : <Empty text={t(['لا توجد أنشطة مسجّلة بعد.', 'No practical activities logged yet.'])}/>}
  </>
}
function ProgressForm({ save }: { save: (e: Entry) => void }) {
  const t = useText(), [error, setError] = useState(false)
  return <FormFrame title={t(['إضافة نشاط عملي', 'Add practical entry'])} back="progress"><form className="grid gap-5" onSubmit={e => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget), name = getValue(fd, 'name'), hours = Number(getValue(fd, 'hours'))
    if (!name || hours <= 0 || hours > 24) { setError(true); return }
    save({ id: crypto.randomUUID(), name, date: getValue(fd, 'date'), note: getValue(fd, 'note'), hours })
  }}>
    {error && <Status error>{t(['أدخل اسم النشاط وعدد الساعات.', 'Enter an activity name and valid hours.'])}</Status>}
    <Field label={t(['اسم النشاط', 'Activity name'])}><input className={input} name="name" required maxLength={100}/></Field>
    <div className="grid gap-4 sm:grid-cols-2"><Field label={t(['التاريخ', 'Date'])}><input className={input} name="date" type="date" required defaultValue={isoDate(new Date())} max={isoDate(new Date())}/></Field>
    <Field label={t(['عدد الساعات', 'Hours'])}><input className={input} name="hours" type="number" min=".5" max="24" step=".5" required/></Field></div>
    <Field label={t(['ملاحظات (اختياري)', 'Notes (optional)'])}><textarea className={input} name="note" rows={3} maxLength={500}/></Field>
    <div><button className={primary}>{t(['حفظ النشاط', 'Save entry'])}</button></div>
  </form></FormFrame>
}

const careers: { id: string; icon: IconName; title: Copy; desc: Copy; skills: Copy[]; resources: { name: string; url: string }[] }[] = [
  { id: 'web', icon: 'code', title: ['تطوير الويب', 'Web development'], desc: ['بناء مواقع وتطبيقات سهلة الاستخدام.', 'Build accessible websites and web applications.'], skills: [['HTML وCSS', 'HTML & CSS'], ['جافاسكريبت', 'JavaScript'], ['التصميم المتجاوب', 'Responsive design']], resources: [{ name: 'MDN Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }, { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/' }] },
  { id: 'network', icon: 'route', title: ['دعم الشبكات', 'Network support'], desc: ['إعداد الشبكات وتشخيص مشكلاتها.', 'Set up networks and troubleshoot common issues.'], skills: [['عنونة IP', 'IP addressing'], ['استكشاف الأعطال', 'Troubleshooting'], ['أساسيات الأمان', 'Security fundamentals']], resources: [{ name: 'Cisco Networking Academy', url: 'https://www.netacad.com/' }] },
  { id: 'automation', icon: 'chart', title: ['الأتمتة الصناعية', 'Industrial automation'], desc: ['تشغيل وصيانة أنظمة التحكم الصناعي.', 'Operate and maintain industrial control systems.'], skills: [['أساسيات الكهرباء', 'Electrical fundamentals'], ['التحكم المنطقي', 'Programmable logic'], ['السلامة المهنية', 'Workplace safety']], resources: [{ name: 'Siemens SCE', url: 'https://www.siemens.com/global/en/products/automation/topic-areas/sce-education-training.html' }] },
]
function Careers({ id }: { id: string }) {
  const t = useText(), selected = careers.find(c => c.id === id)
  if (selected) return <FormFrame title={t(selected.title)} back="careers"><p className="mb-6 text-muted">{t(selected.desc)}</p><SectionTitle title={t(['المهارات المطلوبة', 'Required skills'])}/><ul className="mb-6 grid list-inside list-disc gap-2 text-sm text-muted">{selected.skills.map((s, i) => <li key={i}>{t(s)}</li>)}</ul><SectionTitle title={t(['مصادر التعلّم', 'Learning resources'])}/><div className="grid gap-1">{selected.resources.map(r => <a key={r.url} dir="ltr" href={r.url} target="_blank" rel="noreferrer" className={`${textButton} w-fit`}>{r.name}<Icon name="external" size={16}/></a>)}</div></FormFrame>
  return <><Heading title={t(nav[4].name)}/><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{careers.map(c => <article key={c.id} className={`${panel} p-5`}><span className="mb-4 grid size-10 place-items-center rounded-lg bg-paper text-sea"><Icon name={c.icon}/></span><h2 className="text-lg font-bold">{t(c.title)}</h2><p className="mt-1 text-sm leading-6 text-muted">{t(c.desc)}</p><a href={link(`careers/${c.id}`)} className={`${textButton} mt-3`}>{t(['عرض المسار', 'View path'])}{arrow}</a></article>)}</div></>
}
function getRelevant(profile: Profile) {
  const rank = (o: Opportunity) => Number(o.spec === Number(profile.spec)) * 2 + Number(o.year === Number(profile.year))
  return opportunities.filter(o => o.days >= 0).sort((a, b) => rank(b) - rank(a))
}
function reasonFor(o: Opportunity, profile: Profile): Copy {
  return o.spec === Number(profile.spec) ? ['تناسب تخصصك الدراسي.', 'Matches your specialization.'] : o.year === Number(profile.year) ? ['تناسب صفّك الدراسي.', 'Matches your academic year.'] : ['تعرّفك على مهارات في تخصص آخر.', 'Introduces skills from another specialization.']
}
function Recommendations({ profile }: { profile: Profile }) {
  const t = useText()
  return <><Heading title={t(nav[5].name)} subtitle={t(['اقتراحات حسب تخصصك وصفّك الدراسي.', 'Suggestions based on your specialization and academic year.'])}/><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{getRelevant(profile).slice(0, 3).map(o => <OpportunityCard key={o.id} item={o} reason={t(reasonFor(o, profile))}/>)}</div></>
}

function ProfileFields({ profile }: { profile: Profile }) {
  const t = useText()
  return <>
    <Field label={t(['الاسم الكامل', 'Full name'])}><input className={input} name="name" autoComplete="name" required maxLength={80} defaultValue={profile.name}/></Field>
    <Field label={t(['البريد الإلكتروني', 'Email'])}><input className={input} name="email" type="email" autoComplete="email" required maxLength={120} dir="ltr" defaultValue={profile.email}/></Field>
    <Field label={t(['المدرسة', 'School'])}><input className={input} name="school" required maxLength={120} defaultValue={profile.school}/></Field>
    <div className="grid gap-4 sm:grid-cols-2"><Field label={t(['التخصص', 'Specialization'])}><IndexSelect name="spec" options={specialties} value={profile.spec}/></Field><Field label={t(['الصف الدراسي', 'Academic year'])}><IndexSelect name="year" options={years} value={profile.year}/></Field></div>
  </>
}
function readProfile(fd: FormData): Profile { return { name: getValue(fd, 'name'), email: getValue(fd, 'email'), school: getValue(fd, 'school'), spec: getValue(fd, 'spec'), year: getValue(fd, 'year'), bio: getValue(fd, 'bio') } }
function ProfileView({ edit, profile, save }: { edit: boolean; profile: Profile; save: (p: Profile) => void }) {
  const t = useText(), [error, setError] = useState(false)
  if (edit) return <FormFrame title={t(['تعديل الملف الشخصي', 'Edit profile'])} back="profile"><form className="grid gap-5" onSubmit={e => { e.preventDefault(); const p = readProfile(new FormData(e.currentTarget)); if (!p.name || !p.school) { setError(true); return }; save(p) }}>
    {error && <Status error>{t(['أدخل الاسم والمدرسة.', 'Enter your name and school.'])}</Status>}
    <ProfileFields profile={{ ...profile, name: profile.name || t(demoName), school: profile.school || t(demoSchool) }}/>
    <Field label={t(['نبذة (اختياري)', 'About (optional)'])}><textarea className={input} name="bio" rows={3} maxLength={280} defaultValue={profile.bio}/></Field>
    <div><button className={primary}>{t(['حفظ التغييرات', 'Save changes'])}</button></div>
  </form></FormFrame>
  const fields: { label: Copy; value: string }[] = [{ label: ['المدرسة', 'School'], value: profile.school || t(demoSchool) }, { label: ['البريد الإلكتروني', 'Email'], value: profile.email }, { label: ['التخصص', 'Specialization'], value: t(specialties[Number(profile.spec)]) }, { label: ['الصف الدراسي', 'Academic year'], value: t(years[Number(profile.year)]) }, { label: ['نبذة', 'About'], value: profile.bio }]
  return <><Heading title={t(nav[6].name)} action={<a href={link('profile/edit')} className={primary}>{t(['تعديل الملف', 'Edit profile'])}</a>}/><div className={`${panel} max-w-3xl p-5 md:p-8`}><div className="mb-6 flex items-center gap-3"><span className="grid size-12 place-items-center rounded-xl bg-foam text-sea"><Icon name="user"/></span><div><h2 className="text-xl font-bold">{profile.name || t(demoName)}</h2><p className="text-sm text-muted">{t(['طالب', 'Student'])}</p></div></div><dl className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">{fields.map(f => <div key={f.label[1]} className="min-w-0"><dt className="text-sm font-semibold">{t(f.label)}</dt><dd dir="auto" className="mt-1 w-fit max-w-full break-words text-sm text-muted">{f.value || t(['غير مضاف', 'Not provided'])}</dd></div>)}</dl></div></>
}
function Auth({ register, profile, onDemo }: { register: boolean; profile: Profile; onDemo: (p?: Profile) => void }) {
  const t = useText(), [error, setError] = useState(false)
  return <main id="main" className="grid min-h-[calc(100dvh-77px)] place-items-center bg-paper px-5 py-8"><div className={`${panel} w-full max-w-xl p-5 md:p-8`}>
    {register && <><a href={link('')} className={`${textButton} mb-2`}>{backArrow}{t(['رجوع', 'Back'])}</a><SignupProgress index={0}/></>}
    <div className="mb-4 grid size-12 place-items-center rounded-xl bg-foam text-sea"><Icon name="user"/></div><Heading title={register ? t(['تسجيل طالب', 'Student registration']) : t(['تسجيل الدخول', 'Log in'])} subtitle={t(['وضع تجريبي: استخدم بيانات غير حقيقية. لا يُنشأ حساب فعلي.', 'Prototype: use sample details. No real account is created.'])}/>
    <form className="grid gap-4" onSubmit={e => {
      e.preventDefault()
      const fd = new FormData(e.currentTarget)
      if (register) { const name = getValue(fd, 'name'); if (!name) { setError(true); return }; onDemo({ ...profile, name, email: getValue(fd, 'email') }) } else { onDemo() }
    }}>
      {error && <Status error>{t(['أدخل الاسم للمتابعة.', 'Enter your name to continue.'])}</Status>}
      {register && <Field label={t(['الاسم الكامل', 'Full name'])}><input className={input} name="name" autoComplete="name" defaultValue={profile.name} required maxLength={80}/></Field>}
      <Field label={t(['البريد الإلكتروني', 'Email'])}><input type="email" name="email" autoComplete="email" defaultValue={register ? profile.email : ''} required className={input} dir="ltr" placeholder="student@example.com"/></Field>
      <Field label={t(['كلمة مرور تجريبية', 'Sample password'])}><input type="password" name="password" className={input} autoComplete={register ? 'new-password' : 'current-password'} minLength={8} required/></Field>
      <button className={primary}>{register ? t(['إنشاء ملف تجريبي', 'Create demo profile']) : t(['دخول العرض التجريبي', 'Enter demo'])}{arrow}</button>
    </form>
    <div className="mt-3 flex flex-wrap justify-between gap-x-3"><a className={textButton} href={link(register ? 'login' : 'register')}>{register ? t(['لديك حساب؟ تسجيل الدخول', 'Have an account? Log in']) : t(['طالب جديد؟ سجّل الآن', 'New student? Register'])}</a><a className={textButton} href={link('dashboard')}>{t(['تخطّي إلى لوحة الطالب', 'Skip to dashboard'])}</a></div>
  </div></main>
}

function Sidebar({ active }: { active: string }) {
  const t = useText()
  return <aside className="hidden w-[224px] shrink-0 bg-navy text-white md:block lg:w-[244px]"><div className="sticky top-0 flex min-h-[calc(100dvh-77px)] flex-col p-4">
    <p className="px-3 pb-3 pt-4 text-sm font-semibold text-soft">{t(['مساحة الطالب', 'Student workspace'])}</p>
    <nav aria-label={t(['مساحة الطالب', 'Student workspace'])} className="grid gap-1">{nav.map(item => <a key={item.page} href={link(item.page)} aria-current={active === item.page ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium ${active === item.page ? 'bg-foam text-navy' : 'text-white hover:bg-white/10'}`}><Icon name={item.icon} size={18}/>{t(item.name)}</a>)}</nav>
    <a href={link('')} className="mt-auto flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-soft hover:bg-white/10"><Icon name="exit" size={18}/>{t(['العودة للرئيسية', 'Back to home'])}</a>
  </div></aside>
}

function route() { return (window.location.hash || '#/').replace(/^#\/?/, '').replace(/\/$/, '').split('/') }
export default function App() {
  const [[page, sub, detail], setRoute] = useState(route)
  const [en, setEn] = useState(false), [menu, setMenu] = useState(false)
  const [profile, setProfile] = useState<Profile>(demo)
  const [projects, setProjects] = useState<Project[]>([])
  const [entries, setEntries] = useState<Entry[]>([])
  const [journey, setJourney] = useBrowserState('ats-student-journey-v1', initialJourney)
  const [tracks, setTracks] = useBrowserState('ats-roadmap-tracks-v1', trackSeed)
  const [skills, setSkills] = useBrowserState('ats-roadmap-skills-v1', skillSeed)
  const [resources, setResources] = useBrowserState('ats-roadmap-resources-v1', resourceSeed)
  const [notice, setNotice] = useState<{ target: string; text: Copy } | null>(null)
  const lastRoute = useRef({ page, sub })
  const body = useRef<HTMLElement>(null)
  useEffect(() => {
    const update = () => { setRoute(route()); setMenu(false) }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => { document.documentElement.lang = en ? 'en' : 'ar'; document.documentElement.dir = en ? 'ltr' : 'rtl' }, [en])
  useEffect(() => {
    const previous = lastRoute.current
    if (previous.page !== page || (previous.sub !== sub && page !== 'passport')) {
      window.scrollTo(0, 0)
      body.current?.focus({ preventScroll: true })
    }
    lastRoute.current = { page, sub }
  }, [page, sub])
  useEffect(() => { if (notice && notice.target !== page) setNotice(null) }, [page])
  const t = (copy: Copy) => copy[en ? 1 : 0]
  const student = !['', 'login', 'register'].includes(page)
  const active = page === 'opportunity' ? 'opportunities' : page === 'project' ? 'passport' : page === 'track-result' ? 'roadmap' : page
  const track = tracks.find(item => item.id === journey.track)
  const studentProfile = journey.finished ? { ...profile, school: t(schools[Number(journey.school)]), spec: journey.spec, year: journey.year } : profile
  const selected = opportunities.find(o => o.id === sub)
  const saved = (target: string, text: Copy, path = target) => { setNotice({ target, text }); go(path) }
  const views: Record<string, ReactNode> = {
    dashboard: <>{sub === 'onboarding-saved' && <div className="mb-5"><Status>{t(['حُفظت الإجابات في هذا المتصفح. يمكنك استكمال الإعداد لاحقًا.', 'Your answers were saved in this browser. You can continue later.'])}</Status></div>}<NewDashboard profile={studentProfile} data={journey} track={track} skills={skills} preview={sub === 'preview'} achievements={[...projects.map(p => ({ id: p.id, title: p.name, date: p.date })).sort((a, b) => b.date.localeCompare(a.date)), ...(journey.finished ? experienceFields.filter(f => journey[f.key]).map(f => ({ id: f.key, title: journey[f.key] })) : [])].slice(0, 5)}/></>,
    opportunities: <Opportunities/>,
    opportunity: selected ? <OpportunityDetails item={selected}/> : <Empty text={t(['هذه الفرصة غير موجودة.', 'This opportunity could not be found.'])} action={<a className={secondary} href={link('opportunities')}>{t(nav[1].name)}</a>}/>,
    passport: <Passport tab={sub} projects={projects} data={journey} skills={skills}/>,
    onboarding: <Onboarding data={journey} set={setJourney} skills={skills} finish={() => { setJourney(current => ({ ...current, finished: true, project: current.project.trim(), certificate: current.certificate.trim(), training: current.training.trim() })); go('track-result') }}/>,
    welcome: <JourneyMilestone name={profile.name}/>,
    'roadmap-ready': track ? <JourneyMilestone track={track}/> : <Empty text={t(['اختر مسارًا أولًا.', 'Choose a track first.'])} action={<a href={link(journey.finished ? 'track-result' : 'onboarding')} className={primary}>{t(['متابعة', 'Continue'])}</a>}/>,
    'track-result': journey.finished ? <TrackResult data={journey} tracks={tracks} skills={skills} choose={id => { setJourney(current => ({ ...current, track: id })); go('roadmap-ready') }}/> : <Empty text={t(['أكمل الإعداد لعرض المسارات.', 'Finish onboarding to see your tracks.'])} action={<a className={primary} href={link('onboarding')}>{t(nav[8].name)}</a>}/>,
    roadmap: <Roadmap data={journey} track={track} skills={skills} resources={resources} update={progress => setJourney(current => ({ ...current, progress }))}/>,
    project: <ProjectForm save={p => { setProjects(current => [p, ...current]); saved('passport', ['تم حفظ المشروع.', 'Project saved.'], 'passport/projects') }}/>,
    progress: sub === 'new' ? <ProgressForm save={e => { setEntries(current => [e, ...current]); saved('progress', ['تم حفظ النشاط.', 'Entry saved.']) }}/> : <Progress entries={entries}/>,
    careers: <Careers id={sub}/>,
    recommendations: <Recommendations profile={studentProfile}/>,
    profile: <ProfileView key={sub || 'view'} profile={profile} edit={sub === 'edit'} save={p => { setProfile(p); saved('profile', ['تم تحديث الملف الشخصي.', 'Profile updated.']) }}/>,
  }
  return <Language.Provider value={en}>
    <div hidden={page !== 'admin'}><Admin section={page === 'admin' ? sub : ''} detail={page === 'admin' ? detail : ''} en={en} switchLang={() => setEn(v => !v)} tracks={tracks} setTracks={setTracks} skills={skills} setSkills={setSkills} resources={resources} setResources={setResources}/></div>
    {page !== 'admin' && <>
    <Header en={en} switchLang={() => setEn(v => !v)} page={active} student={student} menu={menu} toggleMenu={() => setMenu(v => !v)}/>
    {!page ? <NewLanding/> : !student ? <Auth key={page} register={page === 'register'} profile={profile} onDemo={p => { if (p) { setProfile(p); go('welcome') } else go('dashboard') }}/> : <div className="flex min-h-[calc(100dvh-77px)] bg-paper">
      <Sidebar active={active}/>
      <main id="main" tabIndex={-1} ref={body} className="min-w-0 flex-1 outline-none">
        <div className="mx-auto max-w-[1200px] px-5 py-6 sm:px-6 md:px-8 md:py-8 xl:px-10">
          {notice?.target === page && <div className="mb-4"><Status>{t(notice.text)}</Status></div>}
          {views[page] || <Empty text={t(['الصفحة غير موجودة.', 'Page not found.'])} action={<a href={link('')} className={secondary}>{t(['الرئيسية', 'Home'])}</a>}/>}
        </div>
      </main>
    </div>}
    </>}
  </Language.Provider>
}

export { useText, useDate, Icon, Brand, Heading, SectionTitle, Badge, Empty, Field, IndexSelect, Status, primary, secondary, textButton, panel, input, arrow, backArrow, link, go, types, specialties, years, levels, isoDate, dayOffset, opportunities, OpportunityCard, getRelevant, reasonFor, shell, tagline }
export type { Copy, IconName, Profile }
