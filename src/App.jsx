import { useState } from 'react'
import { PHASES, STACK } from './promptData.js'
import Layout     from './components/Layout.jsx'
import StackPanel from './components/StackPanel.jsx'
import PhaseNav   from './components/PhaseNav.jsx'
import PromptCard from './components/PromptCard.jsx'

export default function App() {
  const [phase, setPhase]       = useState(0)
  const [open, setOpen]         = useState(null)
  const [q, setQ]               = useState('')

  const current = PHASES[phase]
  const filtered = current.prompts.filter(p =>
    [p.title, p.desc, p.tag, p.slug].some(v =>
      v?.toLowerCase().includes(q.toLowerCase())
    )
  )

  return (
    <Layout>
      <StackPanel items={STACK} />

      <PhaseNav
        phases={PHASES}
        active={phase}
        onChange={i => { setPhase(i); setOpen(null); setQ('') }}
      />

      {/* phase header */}
      <div style={{
        background:'rgba(15,23,42,.7)', border:`1px solid ${current.color}30`,
        borderRadius:12, padding:'16px 20px', marginBottom:16,
        display:'flex', alignItems:'center', gap:14,
      }}>
        <div style={{
          width:40, height:40, borderRadius:10,
          background:`${current.color}15`, border:`1px solid ${current.color}30`,
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:20,
        }}>⬡</div>
        <div>
          <div style={{ fontSize:16, fontWeight:700, color:'#f1f5f9' }}>{current.title}</div>
          <div style={{ fontSize:11, color:current.color, marginTop:2 }}>{current.desc}</div>
        </div>
      </div>

      {/* search */}
      <input
        placeholder="Filter prompts…"
        value={q} onChange={e => setQ(e.target.value)}
        style={{
          width:'100%', padding:'8px 14px', marginBottom:12,
          background:'rgba(15,23,42,.8)', border:'1px solid var(--border)',
          borderRadius:8, color:'#e2e8f0', fontSize:12, outline:'none', fontFamily:'inherit',
        }}
      />

      {/* cards */}
      {filtered.length
        ? filtered.map(p => (
            <PromptCard
              key={p.slug}
              prompt={p}
              color={current.color}
              isOpen={open === p.slug}
              onToggle={() => setOpen(open === p.slug ? null : p.slug)}
            />
          ))
        : <div style={{ textAlign:'center', padding:40, color:'var(--txt-muted)', fontSize:13 }}>
            No prompts match "{q}"
          </div>
      }
    </Layout>
  )
}
