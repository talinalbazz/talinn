import { useEffect, useRef, useState } from 'react'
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
  }, [lang]) // عند تغيير اللغة تنشأ عناصر جديدة فنراقبها من جديد

  // الشريط العلوي يتحرك ليظهر القسم الحالي، وكلام TÉLI يظهر عند كل قسم
  const [talk, setTalk] = useState(true)
  useEffect(() => {
    const box = document.querySelector('.links'), on = box?.querySelector('.on')
    if (on) { const a = on.getBoundingClientRect(), b = box.getBoundingClientRect(); box.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: 'smooth' }) }
    setTalk(true)
    const id = setTimeout(() => setTalk(false), 3500)
    return () => clearTimeout(id)
  }, [here, intro, lang])

  // TÉLI: يندهش عند كل قسم، عيونه تتبع الإصبع، وينام إذا ما تحرك شي
  const [wow, setWow] = useState(false)
  const [asleep, setAsleep] = useState(false)
  useEffect(() => { setWow(true); const id = setTimeout(() => setWow(false), 1300); return () => clearTimeout(id) }, [here])
  useEffect(() => {
    let id
    const wake = () => { setAsleep(false); clearTimeout(id); id = setTimeout(() => setAsleep(true), 25000) }
    const look = e => {
      wake()
      const r = document.querySelector('.buddy')?.getBoundingClientRect()
      if (!r) return
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1
      const s = document.documentElement.style
      s.setProperty('--ex', (x / d * 2.5).toFixed(1) + 'px'); s.setProperty('--ey', (y / d * 2).toFixed(1) + 'px')
      s.setProperty('--hr', Math.max(-2, Math.min(2, x / 150)).toFixed(1) + 'deg')
    }
    const events = ['scroll', 'keydown', 'touchstart']
    events.forEach(n => addEventListener(n, wake, { passive: true }))
    addEventListener('pointermove', look, { passive: true }); addEventListener('pointerdown', look, { passive: true })
    wake()
    return () => { clearTimeout(id); events.forEach(n => removeEventListener(n, wake)); removeEventListener('pointermove', look); removeEventListener('pointerdown', look) }
  }, [])

  const petTimer = useRef()
  const [taps, setTaps] = useState(0)
  const cuddle = () => { setPet(true); setAsleep(false); setTaps(taps + 1); clearTimeout(petTimer.current); petTimer.current = setTimeout(() => setPet(false), 1500) }
  const pets = [x('هههه دغدغة!', 'Hehe, that tickles!'), x('كمان مرة!', 'Again!'), x('أنا نجم العرض', 'I’m the star'), x('يا سلام!', 'Yay!')]
  const says = { top: x('أهلًا! انزل معي', 'Hi! Scroll with me'), about: x('هذي بطلة القصة', 'Meet the lead'), projects: x('أحلى جزء!', 'Best part!'), skills: x('أدواتها', 'Her toolkit'), cv: x('السجل كامل', 'The full credits'), contact: x('لا تروح بدون سلام', 'Say hello') }
  return (
    <>
      {intro && <Intro lang={lang} t={ui[lang]} onLang={toggle} light={light} onTheme={theme} onClose={to => { setIntro(false); if (typeof to === 'string') setTimeout(() => go(to), 50) }} />}
      <div className="sky" aria-hidden="true">{Array.from({ length: 40 }, (_, n) => <i key={n} style={{ left: (n * 37) % 100 + '%', top: (n * 53) % 100 + '%', animationDelay: (n % 7) * .4 + 's' }} />)}</div>
      <div inert={intro ? '' : undefined}>
        <nav>
          <button className="logo" onClick={() => go('top')}>Talin Albaz</button>
          <div className="links">{ids.map(id => <button key={id} className={here === id ? 'on' : ''} onClick={() => go(id)}>{ui[lang][id]}</button>)}
          <button className="pill" onClick={() => setIntro(true)}>{x('🎟️ التذكرة', '🎟️ Ticket')}</button>
          </div>
          <div className="tools"><button className="pill" onClick={theme} aria-label={x('الوضع الفاتح أو الغامق', 'Light or dark mode')}>{light ? '🌙' : '☀️'}</button>
          <button className="pill" onClick={toggle}>{i ? 'عربي' : 'EN'}</button></div>
        </nav>
        <Sections x={x} i={i} t={ui[lang]} go={go} replay={() => setIntro(true)} />
      </div>
      <div className={pet ? 'buddy hop' : 'buddy'} inert={intro ? '' : undefined} role="button" tabIndex="0" aria-label={x('دلّع تيلي', 'Pet TÉLI')} onKeyDown={e => e.key === 'Enter' && cuddle()} onClick={() => cuddle()}>
        <span className={talk || pet || asleep ? 'say' : 'say quiet'}>{pet ? pets[taps % pets.length] : asleep ? x('ززز… حركني', 'Zzz… wake me') : says[here]}</span>
        {pet && <div className="hearts" aria-hidden="true">{[0, 1, 2].map(n => <i key={n} style={{ left: 10 + n * 30 + '%', animationDelay: n * .12 + 's' }}>♥</i>)}</div>}
        <Teli t={ui[lang]} fixed={pet ? 'happy' : asleep ? 'sleep' : wow ? 'curious' : 'calm'} outfit={asleep ? null : here} />
      </div>
    </>
  )
}
