export default function PhaseNav({ phases, active, onChange }) {
  return (
    <div style={{ display:'flex', gap:6, marginBottom:20, overflowX:'auto', padding:'4px 0', scrollbarWidth:'none' }}>
      {phases.map((p, i) => (
        <button key={i} onClick={() => onChange(i)} style={{
          flex:'0 0 auto', padding:'8px 14px', borderRadius:8,
          border:`1px solid ${active === i ? p.color : 'rgba(100,116,139,.2)'}`,
          background: active === i ? `${p.color}18` : 'rgba(15,23,42,.6)',
          color: active === i ? p.color : 'var(--txt-muted)',
          cursor:'pointer', fontSize:11, fontWeight: active === i ? 700 : 500,
          transition:'all .2s', whiteSpace:'nowrap',
        }}>
          <span style={{ opacity:.7 }}>{p.label} · </span>
          {p.title.split(' ').slice(0,2).join(' ')}
        </button>
      ))}
    </div>
  )
}
