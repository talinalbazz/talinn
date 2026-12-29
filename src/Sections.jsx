import { useState } from 'react'
import { profile } from './content.js'
import { dashboards, screens, certs, skillGroups } from './more.js'

const Img = ({ src, alt, open }) => <button className="shot" onClick={() => open(src)} aria-label={alt}><img src={src} alt={alt} decoding="async" /></button>
const Title = ({ n, children }) => <h2 className="title rv"><small>{n}</small>{children}</h2>
// ميلان البطاقة مع حركة الماوس
const tilt = e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - .5) * 10}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 10}deg)` }
const flat = e => { e.currentTarget.style.transform = '' }

export default function Sections({ x, i, t, go, replay }) {
  const [big, setBig] = useState(null)
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState(null) // المشروع المفتوح: data | app | rec
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)
  const [from, setFrom] = useState('')
  const [status, setStatus] = useState('') // missing | sending | sent | failed
  // الإرسال الحقيقي عبر خدمة FormSubmit المجانية (تحتاج تفعيل مرة وحدة من إيميلك)
  const send = async () => {
    if (!name.trim() || !msg.trim() || !/^\S+@\S+\.\S+$/.test(from)) return setStatus('missing')
    setStatus('sending')
    const stop = new AbortController()
    const timer = setTimeout(() => stop.abort(), 20000)
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + profile.email, { signal: stop.signal, method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email: from, message: msg, _subject: 'رسالة جديدة من موقعك' }) })
      const d = await r.json()
      if (!r.ok || String(d.success) !== 'true') throw new Error()
      setStatus('sent'); setMsg('')
    } catch (e) { setStatus(e.name === 'AbortError' ? 'slow' : 'failed') } finally { clearTimeout(timer) }
  }
  const note = { missing: x('اكتب اسمك وإيميل صحيح ورسالتك.', 'Add your name, a valid email and a message.'), sending: x('جاري الإرسال… قد ياخذ ثواني', 'Sending… this can take a few seconds'), slow: x('الخدمة تأخرت بالرد. يمكن رسالتك وصلت، فلا تعيد إرسالها الحين.', 'The service is slow. Your message may have arrived, so don’t resend yet.'), sent: x('وصلت رسالتك ✓', 'Message sent ✓'), failed: x('ما انرسلت. استخدم زر تطبيق الإيميل أو انسخ العنوان.', 'Not sent. Use your email app or copy the address.') }
  const copy = () => navigator.clipboard.writeText(profile.email).then(() => setCopied(true)).catch(() => {})
  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(x('رسالة من ', 'Message from ') + name)}&body=${encodeURIComponent(msg)}`
  return (
    <main>
      <section id="top" className="hero">
        <p className="kicker">{x('✦ العرض الأول ✦', '✦ World premiere ✦')}</p>
        <h1 className="shine">Talin Albaz</h1>
        <p className="lead">{x('تالين الباز · أحوّل البيانات إلى قصص، والأفكار إلى تجارب.', 'I turn data into stories and ideas into experiences.')}</p>
        <div className="row"><button className="gold" onClick={() => go('projects')}>{t.view}</button><button className="pill" onClick={replay}>{x('▶ شاهد الفيلم', '▶ Watch the film')}</button></div>
        <div className="reel" dir="ltr" aria-hidden="true"><div>{[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((n, k) => <img key={k} src={`/img/thumb-${n}.jpg`} width="170" height="110" loading="eager" alt="" />)}</div></div>
        <div className="stats">{[['8', x('لوحات تحليل', 'Dashboards')], ['11', x('شهادات', 'Certificates')], ['2', x('مشاريع برمجية', 'Software projects')], ['∞', x('فضول', 'Curiosity')]].map(([a, b]) => <div key={b} className="card rv"><b>{a}</b>{b}</div>)}</div>
      </section>

      <section id="about">
        <Title n="01">{t.about}</Title>
        <div className="bio rv">
          <div className="story">{profile.about[i ? 'en' : 'ar'].map(p => <p key={p}>{p}</p>)}</div>
          <aside className="card"><img className="me" src="/img/me.png" alt={profile.name[i ? 'en' : 'ar']} /><small>{x('حاليًا', 'Currently')}</small><h3>{x('طالبة ذكاء اصطناعي وعلوم بيانات', 'AI and data science student')}</h3><p>{x('أتعلم وأجرّب وأطوّر نفسي', 'Learning, experimenting and growing')}</p></aside>
        </div>
        <div className="grid frames">{[['❓', x('أسأل', 'Ask'), x('أبدأ بالسؤال الصحيح قبل أي رسم بياني.', 'The right question comes before any chart.')], ['🔎', x('أحلّل', 'Analyse'), x('أنظّف البيانات وأفهم سياقها وأبحث عن الأنماط.', 'Clean the data, learn its context, find patterns.')], ['✨', x('أحكي', 'Tell'), x('أعرض النتيجة بلوحة تساعد على القرار.', 'Show the result in a dashboard that helps decide.')]].map(([e, h, p], k) => <div key={h} className="frame rv" style={{ transitionDelay: k * .2 + 's' }}><div><small>{x('لقطة', 'Take')} {k + 1} · {x('أكشن!', 'Action!')}</small><em>{e}</em><h3>{h}</h3><p>{p}</p></div></div>)}</div>
      </section>

      <section id="projects">
        <Title n="02">{t.projects}</Title>
        <p className="lead rv">{x('شباك التذاكر مفتوح: اختر فيلمك وادخل القاعة.', 'The box office is open: pick a film and step in.')}</p>
        <div className="movies">
          {[['data', '/img/data-2.jpg', x('قصص البيانات', 'Data stories'), x('6 قطاعات · Power BI وExcel', '6 sectors · Power BI & Excel'), x('أرقام خام تتحول إلى قصص.', 'Raw numbers become stories.')],
            ['app', '/img/app-1.jpg', x('تطبيق السينما', 'Cinema app'), 'Flutter', x('عالم الأفلام بين يديك.', 'A world of films in your hands.'), 'https://github.com/talinalbazz/movies.app'],
            ['rec', null, x('نظام توصية اللاعبين', 'Player recommender'), x('النسخة الأولى · Python', 'Version one · Python'), x('من يتعاقد معه النادي؟ البيانات ترشّح.', 'Who should the club sign? The data suggests.'), 'https://github.com/talinalbazz/AI-Player-Recruitment']].map(([id, img, name, meta, line, code]) => (
            <article key={id} className="movie rv">
              <div className="cover">
                <span className="tag">{t.showing}</span>
                {img ? <span className={'art ' + id}><img src={img} alt="" /></span> : <span className="art big" aria-hidden="true">⚽</span>}
                <h3>{name}</h3><small>{meta}</small><p>{line}</p>
                <button className="enter" onClick={() => setOpen(id)}>{x('▶ ادخل العرض', '▶ Enter the screening')}</button>
                {code && <a className="pill" href={code} target="_blank" rel="noreferrer">{t.code}</a>}
              </div>
            </article>))}
          <article className="movie rv"><div className="cover"><span className="tag">{t.soon}</span><span className="art big" aria-hidden="true">🎙️</span><h3>{x('نُطق', 'Nutq')}</h3><p>{x('موقع لتطوير مهارات التحدث والتواصل. الفكرة جاهزة، والتصوير ما بدأ.', 'A website for speaking and communication skills. Filming hasn’t started.')}</p></div></article>
        </div>
      </section>

      <section id="skills">
        <Title n="03">{t.skills}</Title>
        <div className="band" dir="ltr" aria-hidden="true"><div>{[0, 1].map(k => <span key={k}>★ Power BI ★ Python ★ SQL ★ Excel ★ Flutter ★ Data Science ★ Generative AI ★ pandas </span>)}</div></div>
        <div className="grid">{skillGroups.map(([h, list], k) => <div key={h[1]} className="clap rv"><div className="stick" /><div className="slate"><small dir="ltr">SCENE {k + 1} · TAKE 1</small><h3>{h[i]}</h3><ul>{list.map((s, n) => <li key={s} style={{ transitionDelay: .5 + n * .25 + 's' }}><span>★</span>{s}</li>)}</ul></div></div>)}</div>
      </section>

      <section id="cv">
        <Title n="04">{t.cv}</Title>
        <div className="cv rv">
          <aside className="poster">
            <small>{x('فيلم من بطولة', 'A film starring')}</small>
            <img className="me" src="/img/me-laptop.png" alt="" />
            <h3>{profile.name[i ? 'en' : 'ar']}</h3>
            <p>{x('طالبة ذكاء اصطناعي وعلوم بيانات', 'AI and data science student')}</p>
            <p className="stars" aria-hidden="true">★★★★★</p>
            <dl><dt>{x('موقع التصوير', 'Location')}</dt><dd>{x('مكة المكرمة، السعودية', 'Makkah, Saudi Arabia')}</dd><dt>{x('للتواصل', 'Contact')}</dt><dd dir="ltr">{profile.email}</dd></dl>
          </aside>
          <div><h3>{x('🏆 لوحة الشرف', '🏆 Roll of honour')}</h3>
            <div className="row">{['Hash Plus', 'DataCamp', 'IBM SkillsBuild'].map(by => <span key={by} className="chip">{by} · {certs.filter(c => c[1] === by).length}</span>)}</div>
            <ul className="tickets">{[certs[3], certs[0], certs[7]].map(([n, by], k) => <li key={n}><i>{x('شهادة', 'Cert')}<b>{k + 1}</b></i><div><b dir="ltr">{n}</b><span>{by}</span></div></li>)}</ul>
            <div className="row"><button className="gold" onClick={() => setAll(true)}>{x('🎬 افتح قاعة الشهادات', '🎬 Open the certificate hall')} ({certs.length})</button></div>
            <div className="row"><a className="pill" href={profile.hashplus} target="_blank" rel="noreferrer">{x('ملفي في هاش بلس', 'My Hash Plus profile')}</a><button className="pill no-print" onClick={() => window.print()}>{t.print}</button></div></div>
        </div>
      </section>

      <section id="contact">
        <Title n="05">{x('مشهد ما بعد النهاية', 'The after-credits scene')}</Title>
        <div className="credits rv" aria-hidden="true"><div>{[0, 1].map(k => <dl key={k}>{[[x('بطولة', 'Starring'), x('تالين الباز', 'Talin Albaz')], [x('مساعد الإخراج', 'Assistant director'), 'TÉLI 🦊'], [x('تصوير البيانات', 'Cinematography'), 'Power BI · Excel'], [x('المؤثرات', 'Effects'), 'Python · SQL'], [x('ضيف الشرف', 'Guest of honour'), x('أنت', 'You')]].map(([r, n]) => <div key={r}><dt>{r}</dt><dd>{n}</dd></div>)}</dl>)}</div></div>
        <p className="lead rv">{x('عندك فرصة تدريب أو وظيفة، أو فكرة مشروع، أو ملاحظة على أعمالي؟ يسعدني أسمع منك.', 'An internship, a job, a project idea or feedback? I’d love to hear it.')}</p>
        <div className="grid passes">{[['💼', x('فرص التدريب والعمل', 'Internships and jobs'), x('في تحليل البيانات والذكاء الاصطناعي.', 'In data analysis and AI.')], ['🤝', x('التعاون', 'Collaboration'), x('مشاريع طلابية وأفكار جديدة.', 'Student projects and new ideas.')], ['📊', x('لوحات البيانات', 'Dashboards'), x('نحوّل ملف Excel إلى لوحة مفهومة.', 'Turn a spreadsheet into a clear dashboard.')]].map(([e, h, p]) => <div key={h} className="card rv"><em>{e}</em><h3>{h}</h3><p>{p}</p></div>)}</div>
        <h3 className="rv">{x('🎞️ اترك رسالة للبطلة', '🎞️ Leave a note for the star')}</h3>
        <div className="card form rv">
          <input value={name} onChange={e => setName(e.target.value)} placeholder={x('اسمك', 'Your name')} aria-label={x('اسمك', 'Your name')} />
          <input type="email" dir="ltr" value={from} onChange={e => setFrom(e.target.value)} placeholder="email@example.com" aria-label={x('إيميلك', 'Your email')} />
          <textarea rows="4" value={msg} onChange={e => setMsg(e.target.value)} placeholder={x('رسالتك', 'Your message')} aria-label={x('رسالتك', 'Your message')} />
          <div className="row"><button className="gold" disabled={status === 'sending'} onClick={send}>{x('أرسل الرسالة', 'Send message')}</button><a className="pill" href={mail}>{x('تطبيق الإيميل', 'Email app')}</a><button className="pill" onClick={copy}>{copied ? x('تم النسخ ✓', 'Copied ✓') : x('انسخ الإيميل', 'Copy email')}</button></div>
          <p aria-live="polite">{note[status]}</p>
          <p dir="ltr">{profile.email}</p>
          <div className="row"><a className="pill" href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a className="pill" href={profile.hashplus} target="_blank" rel="noreferrer">Hash Plus</a></div>
        </div>
        <p className="fin">{x('النهاية… أو بداية موسم جديد', 'The end… or a new season')}</p>
        <button className="pill" onClick={replay}>{x('🎟️ ارجع لتذكرة الفيلم', '🎟️ Back to your ticket')}</button>
      </section>
      {all && <div className="wall" role="dialog" aria-label={t.certs}>
        <button className="pill close" onClick={() => setAll(false)}>✕ {x('إغلاق', 'Close')}</button>
        <h2 className="hall">{x('★ قاعة الشهادات ★', '★ Certificate hall ★')}</h2>
        <div className="grid">{certs.map(([n, by, d], k) => <div key={n} className="card film" style={{ animationDelay: k * .08 + 's' }}><Img open={setBig} src={`/img/cert-${k + 1}.jpg`} alt={n} /><h4 dir="ltr">{n}</h4><small>{by} · {d}</small></div>)}</div>
      </div>}
      {open && <div className="wall theatre" role="dialog" aria-modal="true">
        <button className="pill close" onClick={() => setOpen(null)}>✕ {x('اخرج من القاعة', 'Leave the screening')}</button>
        {open === 'data' && <>
          <span className="tag">{x('يعرض الآن · بيانات', 'Now showing · Data')}</span>
          <h3>{x('قصص البيانات', 'Data stories')}</h3>
          <p>{x('لوحات تفاعلية بـ Power BI وExcel، كل واحدة تجيب عن أسئلة قطاع مختلف. اضغط على أي لوحة لتكبيرها.', 'Power BI and Excel dashboards, each answering a different sector’s questions. Tap to enlarge.')}</p>
          <div className="grid">{dashboards.map(([n, h, p]) => <div key={n} className="card tilt" onMouseMove={tilt} onMouseLeave={flat}><Img open={setBig} src={`/img/data-${n}.jpg`} alt={h[i]} /><h4>{h[i]}</h4><p>{p[i]}</p></div>)}</div>
                </>}
        {open === 'app' && <>
          <span className="tag">{x('يعرض الآن · تطبيق', 'Now showing · App')}</span>
          <h3>{x('تطبيق السينما', 'Cinema app')}</h3>
          <p>{x('تطبيق Flutter لعشاق الأفلام: من تسجيل الدخول إلى اكتشاف الأفلام وحفظ المفضلة.', 'A Flutter app for film lovers: sign in, discover films and keep favourites.')}</p>
          <Img open={setBig} src="/img/app-1.jpg" alt={x('شاشات التطبيق', 'App screens')} />
          <div className="grid">{screens.map(([n, h]) => <div key={n} className="card tilt" onMouseMove={tilt} onMouseLeave={flat}><Img open={setBig} src={`/img/app-${n}.jpg`} alt={h[i]} /><h4>{h[i]}</h4></div>)}</div>
          <a className="gold" href="https://github.com/talinalbazz/movies.app" target="_blank" rel="noreferrer">{t.code}</a>
                </>}
        {open === 'rec' && <>
          <span className="tag">{x('النسخة الأولى · Python', 'Version one · Python')}</span>
          <h3>{x('نظام توصية اللاعبين', 'Player recommender')}</h3>
          <p>{x('نظام بسيط قائم على البيانات يساعد النادي على ترشيح اللاعبين حسب المركز والعمر والقيمة السوقية والأهداف. وسأطوّره لاحقًا.', 'A simple data-based system that shortlists players by position, age, market value and goals. More to come.')}</p>
          <ol className="steps">{[x('قراءة البيانات من Excel', 'Read Excel data'), x('التصفية بشروط النادي', 'Filter by club needs'), x('توحيد المقاييس', 'Normalise'), x('أوزان حسب المركز', 'Weigh by position'), x('أفضل خمسة', 'Top five')].map(s => <li key={s}>{s}</li>)}</ol>
          <a className="gold" href="https://github.com/talinalbazz/AI-Player-Recruitment" target="_blank" rel="noreferrer">{t.code}</a>
                </>}
      </div>}
      {big && <button className="light" onClick={() => setBig(null)} aria-label={x('إغلاق', 'Close')}><img src={big} alt="" /></button>}
    </main>
  )
}
