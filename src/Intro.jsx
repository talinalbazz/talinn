import { useEffect, useState } from 'react'
import Teli from './Teli.jsx'
import './intro.css'
// كل مشهد: العنوان، الترجمة السينمائية، الصور، ومزاج TÉLI. عدّلي الفيلم من هنا
const scenes = [
  { mood: 'calm', en: ['Scene 1 · Makkah', 'Talin Albaz, a data science and AI student from Makkah, eager to learn everything new.'], ar: ['المشهد الأول · مكة', 'تالين الباز، طالبة علوم بيانات وذكاء اصطناعي من مكة، وعندها شغف تتعلم كل جديد.'] },
  { mood: 'curious', en: ['Scene 2 · The clue', 'Before any chart, she asks: what is the story here?'], ar: ['المشهد الثاني · الخيط', 'قبل أي رسم بياني تسأل: وش القصة هنا؟'] },
  { mood: 'happy', imgs: [1, 2, 4].map(n => `/img/data-${n}.jpg`), en: ['Scene 3 · Data', 'Raw numbers walked in. Stories walked out.'], ar: ['المشهد الثالث · البيانات', 'دخلت أرقام خام، وطلعت قصص.'] },
  { mood: 'happy', imgs: [3, 4, 5].map(n => `/img/app-${n}.jpg`), en: ['Scene 4 · The app', 'She loves films, so she built a cinema.'], ar: ['المشهد الرابع · التطبيق', 'تحب الأفلام، فبنت سينما.'] },
  { mood: 'curious', chips: { en: ['Filter', 'Compare', 'Weigh', 'Top 5'], ar: ['تصفية', 'مقارنة', 'أوزان', 'أفضل ٥'] }, en: ['Scene 5 · The transfer', 'Which player should the club sign?'], ar: ['المشهد الخامس · الصفقة', 'أي لاعب يتعاقد معه النادي؟'] },
  { mood: 'curious', en: ['Next season · Nutq', 'A site for speaking with confidence. Coming soon.'], ar: ['الموسم القادم · نُطق', 'موقع للتحدث بثقة. قريبًا.'] }
]
const words = {
  en: { hook: 'Every number has a story… want to see mine?', sub: 'Take your seat, the premiere of Talin Albaz starts now.', tear: 'Tear your ticket', direct: 'Go straight to the site →', skip: 'Skip', back: 'Back', next: 'Next', pause: 'Pause', play: 'Play', end: 'Before you come in…', warn: 'Warning…\nYou may leave this show wanting to hire me ✨', enter: 'Come on in', watch: 'View projects', talk: 'Write to Talin', again: 'Watch again', ticket: 'Admit one · Season one' },
  ar: { hook: 'ورا كل رقم قصة… تبغى تشوف قصتي؟', sub: 'احجز مقعدك، العرض الأول لتالين الباز يبدأ الآن.', tear: 'اقطع تذكرتك وشاهد العرض', direct: 'ادخل الموقع مباشرة ←', skip: 'تخطي', back: 'السابق', next: 'التالي', pause: 'إيقاف', play: 'تشغيل', end: 'قبل ما تدخل…', warn: 'تحذير…\nممكن تطلع من العرض وأنت تبغى توظفني ✨', enter: 'تفضل، ادخل', watch: 'شاهد المشاريع', talk: 'راسل تالين', again: 'أعد العرض', ticket: 'تذكرة دخول · الموسم الأول' }
}
const SECONDS = 6

export default function Intro({ lang, t, onLang, onClose, light, onTheme }) {
  const [step, setStep] = useState(-1) // -1 التذكرة، وبعد آخر مشهد النهاية
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const [playing, setPlaying] = useState(!still)
  const w = words[lang]
  const scene = scenes[step]
  const [torn, setTorn] = useState(false) // التذكرة انقطعت
  const tear = () => {
    if (torn) return
    if (still) return setStep(0)
    setTorn(true)
    setTimeout(() => setCount(3), 700)
  }
  const [count, setCount] = useState(0) // العد التنازلي قبل الفيلم
  useEffect(() => {
    if (!count) return
    const id = setTimeout(() => { setCount(count - 1); if (count === 1) setStep(0) }, 1000)
    return () => clearTimeout(id)
  }, [count])
  useEffect(() => {
    if (!scene || !playing) return
    const id = setTimeout(() => setStep(step + 1), SECONDS * 1000)
    return () => clearTimeout(id)
  }, [step, playing])

  if (count) return <div className="stage center"><div className="count" key={count}>{count}</div></div>
  if (step === -1) return (
    <div className="stage center door">
      <div className="beam" />
      <div className="wallposters" aria-hidden="true">{['data-1', 'app-2', 'data-2', 'app-3', 'data-3', 'app-4'].map((n, k) => <img key={n} src={`/img/${n}.jpg`} alt="" style={{ animationDelay: k * .5 + 's' }} />)}</div>
      <button className="pill corner second" onClick={onTheme} aria-label="theme">{light ? '🌙' : '☀️'}</button>
      <button className="pill corner" onClick={onLang}>{lang === 'en' ? 'عربي' : 'EN'}</button>
      <div className="marquee">★ TALIN ALBAZ ★</div>
      <div className="mini"><Teli t={t} fixed={torn ? 'happy' : 'curious'} /></div>
      <h1>{w.hook}</h1><p>{w.sub}</p>
      <button className={torn ? 'stub torn' : 'stub'} onClick={tear} aria-label={w.tear}>
        {[0, 1].map(k => <span key={k} aria-hidden="true"><small>{w.ticket}</small><b>{w.tear}</b></span>)}
      </button>
      <button className="pill direct" onClick={onClose}>{w.direct}</button>
    </div>
  )
  return (
    <div className="stage film">
      <div className="curtain left" /><div className="curtain right" />
      <div className="bars">{scenes.map((_, i) => <i key={i} className={i < step ? 'done' : i === step && playing ? 'run' : i === step ? 'done' : ''} style={{ animationDuration: SECONDS + 's' }} />)}</div>
      {scene ? (
        <div className="screen" key={step}>
          <h2>{scene[lang][0]}</h2>
          {scene.imgs && <div className="shots">{scene.imgs.map((s, i) => <img key={s} src={s} alt="" style={{ animationDelay: i * .5 + 's' }} />)}</div>}
          {scene.chips && <div className="row">{scene.chips[lang].map((c, i) => <span key={c} className="chip" style={{ animationDelay: .6 + i * .8 + 's' }}>{c}</span>)}</div>}
          <div className="mini"><Teli t={t} fixed={scene.mood} /></div>
          <p className="subtitle">{scene[lang][1]}</p>
        </div>
      ) : (
        <div className="screen">
          <small className="before">{w.end}</small><h1 className="warnline">{w.warn}</h1>
          <div className="mini"><Teli t={t} fixed="happy" /></div>
          <div className="row">
            <button className="gold" onClick={() => onClose()}>{w.enter}</button>
            <button className="pill" onClick={() => onClose('projects')}>{w.watch}</button>
            <button className="pill" onClick={() => onClose('contact')}>{w.talk}</button>
            <button className="pill" onClick={() => setStep(0)}>{w.again}</button>
          </div>
        </div>
      )}
      <div className="row controls">
        <button className="pill" disabled={step === 0} onClick={() => setStep(step - 1)}>{w.back}</button>
        {scene && <button className="pill" onClick={() => setPlaying(!playing)}>{playing ? w.pause : w.play}</button>}
        {scene && <button className="pill" onClick={() => setStep(step + 1)}>{w.next}</button>}
        <button className="link" onClick={() => onClose()}>{w.skip}</button>
      </div>
    </div>
  )
}
