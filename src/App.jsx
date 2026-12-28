import { useEffect, useState } from 'react'
import Intro from './Intro.jsx'
import Teli from './Teli.jsx'
import Sections from './Sections.jsx'
import { ui } from './content.js'

export const ids = ['about', 'projects', 'skills', 'cv', 'contact']
export default function App() {
  const [lang, setLang] = useState('ar')
  const [intro, setIntro] = useState(true)
  const [here, setHere] = useState('top')
  const [pet, setPet] = useState(false)
  // الوضع الفاتح أو الغامق، ويتذكر اختيار الزائر
  const [light, setLight] = useState(() => { try { return localStorage.getItem('theme') === 'light' } catch { return false } })
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try { localStorage.setItem('theme', light ? 'light' : 'dark') } catch {}
  }, [light])
  const theme = () => setLight(!light)
  const i = lang === 'ar' ? 0 : 1
  const x = (ar, en) => (i ? en : ar)
  const toggle = () => setLang(i ? 'ar' : 'en')
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = i ? 'ltr' : 'rtl' }, [lang])
  useEffect(() => {
    // يظهر العناصر عند النزول، ويعرف القسم الحالي
    const show = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .1 })
    const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setHere(e.target.id)), { rootMargin: '-45% 0px -50%' })
    document.querySelectorAll('.rv').forEach(el => show.observe(el))
    document.querySelectorAll('section[id]').forEach(el => spy.observe(el))
    return () => { show.disconnect(); spy.disconnect() }
  }, [])

  const says = { top: x('أهلًا! انزل معي', 'Hi! Scroll with me'), about: x('هذي بطلة القصة', 'Meet the lead'), projects: x('أحلى جزء!', 'Best part!'), skills: x('أدواتها', 'Her toolkit'), cv: x('السجل كامل', 'The full credits'), contact: x('لا تروح بدون سلام', 'Say hello') }
  return (
    <>
      {intro && <Intro lang={lang} t={ui[lang]} onLang={toggle} light={light} onTheme={theme} onClose={to => { setIntro(false); if (typeof to === 'string') setTimeout(() => go(to), 50) }} />}
      <div className="sky" aria-hidden="true">{Array.from({ length: 40 }, (_, n) => <i key={n} style={{ left: (n * 37) % 100 + '%', top: (n * 53) % 100 + '%', animationDelay: (n % 7) * .4 + 's' }} />)}</div>
      <div inert={intro ? '' : undefined}>
        <nav>
          <button className="logo" onClick={() => go('top')}>Talin Albaz</button>
          {ids.map(id => <button key={id} className={here === id ? 'on' : ''} onClick={() => go(id)}>{ui[lang][id]}</button>)}
          <button className="pill" onClick={() => setIntro(true)}>{x('🎟️ التذكرة', '🎟️ Ticket')}</button>
          <button className="pill" onClick={theme} aria-label={x('الوضع الفاتح أو الغامق', 'Light or dark mode')}>{light ? '🌙' : '☀️'}</button>
          <button className="pill" onClick={toggle}>{i ? 'عربي' : 'EN'}</button>
        </nav>
        <Sections x={x} i={i} t={ui[lang]} go={go} replay={() => setIntro(true)} />
      </div>
      <div className="buddy" inert={intro ? '' : undefined} onClick={() => { setPet(true); setTimeout(() => setPet(false), 1500) }}>
        <span>{pet ? x('هههه!', 'Hehe!') : says[here]}</span>
        <Teli t={ui[lang]} fixed={pet ? 'happy' : here === 'projects' ? 'curious' : 'calm'} />
      </div>
    </>
  )
}
