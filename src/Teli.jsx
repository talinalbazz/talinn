import { useState } from 'react'
import './teli.css'
// mood تحدد وجه TÉLI، والـ CSS يتولى الحركة
export default function Teli({ t, fixed, outfit }) {
  const [own, setMood] = useState('calm')
  const mood = fixed || own
  return (
    <div className={`teli ${mood}`}>
      <svg width="100%" style={{maxWidth: 320}} viewBox="-5 0 225 200" role="img" aria-label="TÉLI, a light pink fox with a star on its tail">
<g className="tail"><path d="M122 172C185 196 214 130 170 80C176 118 156 138 118 140Z" fill="#F9C6D6"/><path d="M170 80C192 96 196 122 188 138C181 122 172 128 168 112Z" fill="#FFF6F9"/><path className="star" d="M172 48L180 66L198 69L185 82L189 101L172 91L156 101L159 82L147 69L165 66Z" fill="#FFD36E"/><path className="spark" d="M205 45l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM142 38l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#FFE7A8"/></g>
<g className="body"><ellipse cx="95" cy="155" rx="38" ry="34" fill="#F9C6D6"/><ellipse cx="95" cy="162" rx="23" ry="25" fill="#FFF6F9"/><ellipse cx="78" cy="187" rx="15" ry="9" fill="#E89AB5"/><ellipse cx="112" cy="187" rx="15" ry="9" fill="#E89AB5"/>
<g className="head"><g className="ear l"><path d="M40 84L34 14Q70 24 86 52Z" fill="#F9C6D6"/><path d="M48 62L45 29Q64 37 73 52Z" fill="#FF9EBB"/></g><g className="ear r"><path d="M150 84L156 14Q120 24 104 52Z" fill="#F9C6D6"/><path d="M142 62L145 29Q126 37 117 52Z" fill="#FF9EBB"/></g>
<path d="M95 42C140 42 164 72 165 96L178 108L158 108Q156 118 132 124Q95 144 58 124Q34 118 32 108L12 108L25 96C26 72 50 42 95 42Z" fill="#F9C6D6"/><path d="M32 102C55 94 75 100 95 116C115 100 135 94 158 102Q150 118 130 122Q95 144 60 122Q40 118 32 102Z" fill="#FFF6F9"/>
<circle cx="53" cy="112" r="8" fill="#FF9EBB"/><circle cx="137" cy="112" r="8" fill="#FF9EBB"/><path d="M46 120L20 124M48 126L26 135M144 120L170 124M142 126L164 135" fill="none" stroke="#E89AB5" strokeWidth="1.5" strokeLinecap="round"/><ellipse cx="95" cy="111" rx="6" ry="4.5" fill="#1F2740"/><g stroke="none" className="f calm"><g className="blink"><ellipse cx="69" cy="92" rx="11" ry="13" fill="#1F2740"/><circle cx="73" cy="87" r="3.96" fill="#FFF"/><circle cx="66" cy="97" r="2" fill="#FFF"/><ellipse cx="121" cy="92" rx="11" ry="13" fill="#1F2740"/><circle cx="125" cy="87" r="3.96" fill="#FFF"/><circle cx="118" cy="97" r="2" fill="#FFF"/></g><path d="M84 118Q90 125 95 118Q100 125 106 118" fill="none" stroke="#1F2740" strokeWidth="3.5" strokeLinecap="round"/></g><g stroke="none" className="f curious"><g className="blink"><ellipse cx="69" cy="92" rx="14" ry="16" fill="#1F2740"/><circle cx="73" cy="87" r="5.04" fill="#FFF"/><circle cx="66" cy="97" r="2" fill="#FFF"/><ellipse cx="121" cy="92" rx="14" ry="16" fill="#1F2740"/><circle cx="125" cy="87" r="5.04" fill="#FFF"/><circle cx="118" cy="97" r="2" fill="#FFF"/></g><ellipse cx="95" cy="123" rx="5" ry="6" fill="#1F2740"/></g><g stroke="none" className="f happy"><path d="M56 95Q69 79 82 95M108 95Q121 79 134 95" fill="none" stroke="#1F2740" strokeWidth="4.5" strokeLinecap="round"/><path d="M82 117Q95 140 108 117Z" fill="#1F2740"/><path d="M89 126Q95 122 101 126Q95 134 89 126Z" fill="#FF8FB3"/></g><g stroke="none" className="face-sleep f sleep"><path d="M58 92q11 10 22 0M110 92q11 10 22 0" fill="none" stroke="#1F2740" strokeWidth="4" strokeLinecap="round"/><path d="M88 120q7 5 14 0" fill="none" stroke="#1F2740" strokeWidth="3"/><text x="160" y="50" fill="#FFE7A8" stroke="none" fontSize="26">z z</text></g>
        {outfit && <g transform="translate(-15 -11)" stroke="none">
          {outfit === 'about' && <><circle cx="137" cy="103" r="22" fill="#B5D4F4" fillOpacity=".15" stroke="#854F0B" strokeWidth="6"/><path d="M152 119l24 26" stroke="#854F0B" strokeWidth="8" strokeLinecap="round"/></>}
          {outfit === 'projects' && <><rect x="66" y="89" width="36" height="28" rx="5" fill="#E24B4A" fillOpacity=".22" stroke="#222" strokeWidth="3"/><rect x="118" y="89" width="36" height="28" rx="5" fill="#378ADD" fillOpacity=".22" stroke="#222" strokeWidth="3"/><path d="M102 98h16" stroke="#222" strokeWidth="3"/></>}
          {outfit === 'cv' && <><path d="M62 46L110 26L158 46L110 66Z" fill="#26215C"/><path d="M158 46v28" stroke="#FFD36E" strokeWidth="4"/></>}
          {outfit === 'skills' && <g transform="translate(0 -4)"><rect x="72" y="166" width="76" height="40" fill="#1F2740"/><path d="M72 152h76v14H72z" fill="#fff"/><path d="M82 152l12 14M106 152l12 14M130 152l12 14" stroke="#1F2740" strokeWidth="7"/></g>}
          {outfit === 'contact' && <g transform="translate(0 -6)"><path d="M84 168h52l-8 42H92Z" fill="#E24B4A"/><path d="M98 168l3 42M122 168l-3 42" stroke="#fff" strokeWidth="6"/><g fill="#FFE7A8"><circle cx="92" cy="165" r="10"/><circle cx="108" cy="159" r="12"/><circle cx="126" cy="164" r="11"/></g></g>}
        </g>}</g></g></svg>
      <p aria-live="polite">{t.lines[mood]}</p>
      <div className="row">
        {['calm', 'curious', 'happy'].map(m => <button key={m} className="ghost" onClick={() => setMood(m)}>{t[m]}</button>)}
      </div>
    </div>
  )
}
