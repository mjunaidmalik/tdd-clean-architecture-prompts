import CopyButton from './CopyButton.jsx'

const TAG_CLR = {
  'Unit Test':          '#60a5fa',
  'Integration Test':   '#34d399',
  'Implementation':     '#fbbf24',
  'Unit Test + Impl':   '#a78bfa',
  'Audit':              '#fb923c',
  'Refactor':           '#f472b6',
  'Utility':            '#67e8f9',
}

export default function PromptCard({ prompt, color, isOpen, onToggle }) {
  const tc = TAG_CLR[prompt.tag] || '#94a3b8'
  const lines = prompt.content.split('\n')

  return (
    <div style={{
      background:'rgba(15,23,42,.8)',
      border:`1px solid ${isOpen ? color + '40' : 'rgba(100,116,139,.15)'}`,
      borderRadius:10, overflow:'hidden', marginBottom:8, transition:'border-color .2s',
    }}>
      {/* header row */}
      <button onClick={onToggle} style={{
        width:'100%', background:'none', border:'none', cursor:'pointer',
        padding:'14px 18px', display:'flex', alignItems:'center',
        justifyContent:'space-between', color:'#e2e8f0',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, textAlign:'left' }}>
          <span style={{
            fontSize:10, fontWeight:700, padding:'3px 8px', borderRadius:4,
            background:'#1e293b', color:tc, border:`1px solid ${tc}30`, whiteSpace:'nowrap',
          }}>{prompt.tag}</span>
          <div>
            <div style={{ fontSize:13, fontWeight:600, color:'#f1f5f9' }}>{prompt.title}</div>
            <div style={{ fontSize:11, color:'var(--txt-muted)', marginTop:2 }}>{prompt.desc}</div>
          </div>
        </div>
        <span style={{ color, fontSize:14, transition:'transform .2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0)' }}>▾</span>
      </button>

      {/* expanded body */}
      {isOpen && (
        <div style={{ borderTop:`1px solid ${color}20` }}>
          <div className="prompt-scroll" style={{
            background:'rgba(10,14,26,.9)', padding:'16px 18px',
            maxHeight:440, overflowY:'auto',
          }}>
            <pre style={{ margin:0, fontSize:11, lineHeight:1.7, color:'#cbd5e1', whiteSpace:'pre-wrap', wordBreak:'break-word', fontFamily:'inherit' }}>
              {lines.map((line, i) => {
                let c = '#cbd5e1'
                if (line.startsWith('##'))                             c = '#a5b4fc'
                else if (line.startsWith('- ') || line.startsWith('* ')) c = '#94a3b8'
                else if (line.startsWith('```'))                       c = '#6366f140'
                else if (line.includes('{') && line.includes('}'))     c = '#fbbf24'
                return <span key={i} style={{ color:c, display:'block' }}>{line || '\u00A0'}</span>
              })}
            </pre>
          </div>
          <div style={{ padding:'12px 18px', borderTop:`1px solid ${color}15` }}>
            <CopyButton text={prompt.content} color={color} />
          </div>
        </div>
      )}
    </div>
  )
}
