import { useState } from 'react'

export default function StackPanel({ items }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ marginBottom:24 }}>
      <button onClick={() => setOpen(!open)} style={{
        width:'100%', background:'rgba(15,23,42,.8)', border:'1px solid rgba(99,102,241,.2)',
        borderRadius:10, padding:'12px 18px', cursor:'pointer', color:'#94a3b8',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        fontSize:12, letterSpacing:'.5px', transition:'all .2s',
      }}>
        <span style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ color:'#6366f1' }}>⚙</span>
          <span style={{ color:'#c7d2fe', fontWeight:600 }}>RESOLVED TECH STACK</span>
        </span>
        <span style={{ color:'#6366f1', fontSize:14 }}>{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <div style={{
          display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:8,
          marginTop:8, padding:16,
          background:'rgba(15,23,42,.6)', border:'1px solid rgba(99,102,241,.12)', borderRadius:10,
        }}>
          {items.map((it, i) => (
            <div key={i} style={{
              background:'rgba(30,41,59,.6)', borderRadius:8, padding:'10px 12px',
              border:'1px solid rgba(99,102,241,.1)',
            }}>
              <div style={{ fontSize:10, color:'var(--txt-muted)', textTransform:'uppercase', letterSpacing:1, marginBottom:4 }}>{it.label}</div>
              <div style={{ fontSize:13, color:'#c7d2fe', fontWeight:600, marginBottom:3 }}>{it.value}</div>
              <div style={{ fontSize:10, color:'var(--txt-muted)', lineHeight:1.4 }}>{it.reason}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
