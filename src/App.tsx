import { useCallback, useEffect, useRef, useState } from 'react'
import { cakes, categories, type Cake } from './content'
import { initialLanguage, translate, type Language } from './i18n'
import MobileMenu from './MobileMenu'
type Translate = (text: string) => string
const Logo = ({ t }: { t: Translate }) => <img src="/images/cokolend-logo.jpg" alt={t('Слаткарница Чоколенд')} width="1024" height="1024" />
const NavBrand = ({ t }: { t: Translate }) => <a className="nav-brand" href="#home" aria-label={t('Чоколенд — почетна')}><span className="nav-emblem"><Logo t={t} /></span><span className="nav-wordmark">{t('ЧОКОЛЕНД')}<span>{t('СЛАТКАРНИЦА')}</span></span></a>
const Arrow = () => <span aria-hidden="true">↗</span>
function App() {
 const [language, setLanguage] = useState<Language>(initialLanguage)
 const t: Translate = text => translate(language, text)
 useEffect(() => {
  document.documentElement.lang = language
  document.title = translate(language, 'Чоколенд — Животот е посладок со торта.')
  document.querySelector('meta[name="description"]')?.setAttribute('content', translate(language, 'Чоколенд — слатка приказна за големите денови и малите задоволства. Откријте инспирација за вашата следна омилена торта.'))
  try { localStorage.setItem('cokolend-language', language) } catch { /* Keep switching usable without storage. */ }
 }, [language])
 const [ready, setReady] = useState(false)
 const [menuOpen, setMenuOpen] = useState(false)
 const closeMenu = useCallback(() => setMenuOpen(false), [])
 const [category, setCategory] = useState('Сите')
 const [selected, setSelected] = useState<Cake | null>(null)
 const dialog = useRef<HTMLDialogElement>(null)
 const loaderVideo = useRef<HTMLVideoElement>(null)
 useEffect(() => { if (ready) loaderVideo.current?.pause() }, [ready])
 useEffect(() => {
  let cancelled = false
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const image = new Image()
  image.src = '/images/cokolend-logo.jpg'
  const hero = new Image()
  hero.src = '/images/hero.jpg'
  let limit: ReturnType<typeof setTimeout>
  let minimum: ReturnType<typeof setTimeout>
  const assets = Promise.allSettled([image.decode(), hero.decode(), document.fonts.ready])
  const deadline = new Promise(resolve => { limit = setTimeout(resolve, 2000) })
  const pause = new Promise(resolve => { minimum = setTimeout(resolve, reducedMotion ? 0 : 2800) })
  Promise.all([Promise.race([assets, deadline]), pause]).then(() => {
   if (!cancelled) setReady(true)
  })
  return () => { cancelled = true; clearTimeout(limit); clearTimeout(minimum) }
 }, [])
 useEffect(() => {
  if (!ready || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const elements = document.querySelectorAll<HTMLElement>('.reveal')
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
   if (entry.isIntersecting) {
    entry.target.classList.remove('reveal-pending')
    entry.target.classList.add('revealed')
    observer.unobserve(entry.target)
   }
  }), { threshold: .08, rootMargin: '0px 0px -30px 0px' })
  elements.forEach(element => {
   if (element.getBoundingClientRect().top >= window.innerHeight) {
    element.classList.add('reveal-pending')
    observer.observe(element)
   }
  })
  return () => { observer.disconnect(); elements.forEach(element => element.classList.remove('reveal-pending')) }
 }, [ready, category, language])
 return <>
 <div className={ready ? 'brand-loader is-ready' : 'brand-loader'} aria-hidden="true"><div className="loader-brand">{t('ЧОКОЛЕНД')}<span>{t('СО ЉУБОВ, СЛОЈ ПО СЛОЈ')}</span></div><video ref={loaderVideo} className="cake-film" autoPlay muted loop playsInline preload="auto" poster="/images/cake-making-poster.svg"><source src="/video/cake-making.webm" type="video/webm" /></video><p>{t('Подготвуваме нешто слатко за вас…')}</p><span className="loader-line" /></div>
 <div className={ready ? 'site-shell is-ready' : 'site-shell'}>
 <a className="skip-link" href="#main">{t('Кон содржината')}</a>
 <div className="announcement">{t('Мали задоволства. Големи моменти.')}<span>✳</span>{t('Направени со љубов.')}</div>
 <header><NavBrand t={t} /><nav id="navigation" className="navigation" aria-label={t('Главна навигација')}>{[['#cakes','Нашите торти'],['#occasions','За секој повод'],['#about','Нашата приказна']].map(([href,label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{t(label)}</a>)}<a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>{t('Да создадеме нешто слатко')}<Arrow /></a></nav><div className="header-actions"><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-haspopup="dialog" aria-label={t('Мени ☰')} onClick={() => setMenuOpen(true)}><svg className="hamburger-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button></div></header>
 <main id="main"><section className="hero" id="home"><div className="hero-copy"><p className="eyebrow">{'● ' + t('ДОБРЕДОЈДОВТЕ ВО ЧОКОЛЕНД')}</p><h1>{t('Животот е')}<br/>{t('посладок')}<br/>{t('со')}{' '}<em>{t('торта.')}</em></h1><p className="intro">{t('За големите денови. За малите победи.')}<br/>{t('И за сите оние „само уште едно парче“.')}</p><a className="button" href="#cakes">{t('Пронајдете го вашиот вкус')}<Arrow /></a><div className="hero-foot"><span>✳</span><p>{t('Внимателно изработени.')}<br/><strong>{t('Со љубов, до последната трошка.')}</strong></p></div></div><div className="hero-visual"><img src="/images/hero.jpg" alt={t('Чоколадна торта со крем и овошје')} fetchPriority="high"/><div className="image-label">{t('СРЕЌАТА ИМА ВКУС.')}</div><div className="round-seal">{t('малку магија')}<span>✳</span>{t('многу чоколадо')}</div><a className="image-caption" href="#cakes"><span>{t('Едно парче среќа,')}<br/><em>{t('ве молам.')}</em></span><span className="circle-arrow">↗</span></a></div></section>
 <div className="marquee" aria-hidden="true"><div>{Array.from({length:4},(_,i)=><span key={i}>{t('СО ЉУБОВ И ЧОКОЛАДО')}<b>✳</b>{t('ЗА МОМЕНТИ ШТО СЕ ПАМЕТАТ')}<b>✳</b> </span>)}</div></div>
 <section id="cakes" className="collection section-pad"><div className="section-heading reveal"><div><p className="eyebrow">{t('ИЗБЕРЕТЕ ГО ВАШЕТО СЛАТКО')}</p><h2>{t('Една желба.')}<br/><em>{t('Безброј вкусови.')}</em></h2></div><p>{t('Од првиот поглед до последниот залак.')}<br/>{t('Откријте ја вашата следна омилена торта.')}</p></div><div className="filters reveal" aria-label={t('Категории на торти')}>{categories.map(item=><button key={item} aria-pressed={category===item} onClick={()=>setCategory(item)}>{t(item)}{category===item && ' ↗'}</button>)}</div><div className="cake-grid">{cakes.filter(cake=>category==='Сите'||cake.category===category).map(cake=><button className="cake-card reveal" key={cake.id} onClick={()=>{setSelected(cake);dialog.current?.showModal()}}><div className="cake-photo"><img src={cake.image} alt={t(cake.alt)} loading="lazy"/><span className="cake-badge">{t(cake.category)}</span><span className="card-arrow">↗</span></div><div className="cake-info"><h3>{t(cake.name)}</h3><p>{t(cake.note)}</p></div></button>)}</div><p className="sample-note">{t('Мала доза инспирација — фотографиите и вкусовите се примерни.')}</p></section>
 <section className="occasion section-pad" id="occasions"><div className="reveal"><p className="eyebrow">{t('НЕ СЕ ЧЕКА ПОВОД ЗА СРЕЌА')}</p><h2>{t('Секој момент')}<br/>{t('заслужува')}{' '}<em>{t('свое парче.')}</em></h2></div><div className="occasion-links reveal">{[['01','Родендени','Уште една свеќичка. Уште една желба.'],['02','Свадби и прослави','Сладок почеток на вашата приказна.'],['03','Само затоа','Најубавиот повод? Не ви треба повод.']].map(([n,title,desc])=><a href="#contact" key={n}><span className="occasion-number">{n}</span><div><h3>{t(title)}</h3><p>{t(desc)}</p></div><Arrow/></a>)}</div></section>
 <section className="story section-pad" id="about"><div className="story-photo reveal"><img src="/images/story.jpg" alt={t('Десерт подготвен со внимание кон секој детал')} loading="lazy"/><span>{t('ОД НАШАТА КУЈНА, СО ЉУБОВ.')}</span></div><div className="story-copy reveal"><span className="story-flower" aria-hidden="true">✳</span><p className="eyebrow">{t('НАШАТА СЛАТКА ПРИКАЗНА')}</p><h2>{t('Зад секоја торта,')}<br/><em>{t('има малку срце.')}</em></h2><p>{t('Веруваме дека најубавите спомени се создаваат околу маса. Со драги луѓе, искрени насмевки и нешто навистина вкусно.')}</p><p>{t('Во Чоколенд, токму таа мисла е нашата инспирација. Внимание во секој детал, љубов во секој слој и радост во секое парче.')}</p><a className="text-link" href="#contact">{t('Ајде да ја создадеме вашата приказна')}<Arrow/></a></div></section>
 <section className="contact section-pad reveal" id="contact"><p className="eyebrow">{t('НАЈУБАВИТЕ ПРИКАЗНИ ПОЧНУВААТ СО ЖЕЛБА')}</p><h2>{t('Што слатко')}<br/><em>{t('замислувате?')}</em></h2><p>{t('Вашата идеја. Нашата слатка инспирација.')}</p><details><summary className="button">{t('Да разговараме')}<Arrow/></summary><div className="contact-details"><h3>{t('Наскоро ќе се поврземе.')}</h3><p>{t('Контактите и можноста за нарачка ќе бидат достапни наскоро. Дотогаш, разгледајте ја нашата слатка инспирација.')}</p><a href="#cakes" className="text-link">{t('Назад кон тортите ↗')}</a></div></details><span className="contact-flower" aria-hidden="true">✳</span></section></main>
 <footer className="site-footer">
  <div className="footer-main">
   <div className="footer-brand-block">
    <NavBrand t={t} />
    <p className="footer-tagline">{t('Малку љубов.')}<br /><em>{t('Многу чоколадо.')}</em></p>
    <p className="footer-description">{t('За големите денови и малите задоволства.')}<br />{t('Со љубов, до последната трошка.')}</p>
   </div>
   <nav className="footer-nav" aria-label={t('Навигација во подножјето')}>
    <h2>{t('Откријте го Чоколенд')}</h2>
    <a href="#cakes">{t('Нашите торти')}<Arrow /></a>
    <a href="#occasions">{t('За секој повод')}<Arrow /></a>
    <a href="#about">{t('Нашата приказна')}<Arrow /></a>
   </nav>
   <div className="footer-invitation">
    <p className="eyebrow">{t('ВАШАТА СЛЕДНА СЛАТКА ПРИКАЗНА')}</p>
    <h2>{t('Имате повод')}<br />{t('за')}{' '}<em>{t('нешто слатко?')}</em></h2>
    <a className="footer-contact" href="#contact">{t('Да создадеме нешто заедно')}<Arrow /></a>
   </div>
  </div>
  <div className="footer-base"><p>© {new Date().getFullYear()} {t('Чоколенд')}. {t('Сите права се задржани.')}</p><a href="#home">{t('Назад на почеток')}<span aria-hidden="true">↑</span></a></div>
 </footer>
 <dialog aria-label={t(selected ? selected.name : "Детали за торта")} ref={dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><button className="dialog-close" aria-label={t('Затвори детали')} onClick={()=>dialog.current?.close()}>×</button>{selected&&<div className="dialog-content"><img src={selected.image} alt={t(selected.alt)}/><div><p className="eyebrow">{t(selected.category)}</p><h2>{t(selected.name)}</h2><p>{t(selected.description)}</p><p className="sample-note">{t('Примерна понуда и фотографија. Деталите и алергените ќе бидат потврдени со конечниот каталог.')}</p><a className="button" href="#contact" onClick={()=>dialog.current?.close()}>{t('За вашата прослава')}<Arrow/></a></div></div>}</dialog>
 </div>
 <MobileMenu open={menuOpen} onClose={closeMenu} language={language} onLanguageChange={setLanguage} t={t} />
 </>
}
export default App
