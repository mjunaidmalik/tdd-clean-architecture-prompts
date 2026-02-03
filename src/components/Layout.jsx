export default function Layout({ children }) {
  return (
    <div style={{ position:'relative', minHeight:'100vh', overflow:'hidden' }}>
      {/* ambient glows */}
      <div style={{ position:'absolute', top:'-200px', left:'-200px', width:600, height:600,
        background:'radial-gradient(circle,rgba(99,102,241,.12) 0%,transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-150px', right:'-150px', width:500, height:500,
        background:'radial-gradient(circle,rgba(168,85,247,.1) 0%,transparent 70%)', pointerEvents:'none' }} />

      <div style={{ position:'relative', zIndex:1, maxWidth:960, margin:'0 auto', padding:'32px 20px' }}>
        {/* header */}
        <div style={{ textAlign:'center', marginBottom:36 }}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap:10,
            background:'rgba(99,102,241,.1)', border:'1px solid rgba(99,102,241,.25)',
            borderRadius:8, padding:'6px 14px', marginBottom:16,
          }}>
            <span style={{ width:8, height:8, borderRadius:'50%', background:'#6366f1', boxShadow:'0 0 8px #6366f1' }} />
            <span style={{ fontSize:11, color:'#a5b4fc', letterSpacing:'1.5px', textTransform:'uppercase' }}>TDD Prompt Engine</span>
          </div>
          <h1 style={{
            fontSize:28, fontWeight:700, margin:'0 0 8px',
            background:'linear-gradient(135deg,#a5b4fc,#c084fc,#e879f9)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>Clean Architecture · .NET 10 · TDD</h1>
          <p style={{ color:'var(--txt-muted)', fontSize:13, margin:0 }}>
            6-phase prompt chain · Detroit ↔ London hybrid · copy-paste ready
          </p>
        </div>

        {children}

        {/* footer */}
        <div style={{ marginTop:32, paddingTop:20, borderTop:'1px solid var(--border)', textAlign:'center' }}>
          <div style={{ fontSize:10, color:'var(--txt-muted)', lineHeight:1.8 }}>
            <strong style={{ color:'#64748b' }}>WORKFLOW ORDER</strong><br />
            Domain Entity → Value Objects → Command Handler → Query Handler → Validation → Repository → Controller → Integration Slice<br />
            <span style={{ marginTop:8, display:'inline-block' }}>
              <strong style={{ color:'#64748b' }}>PLACEHOLDER SYNTAX:</strong>{' '}
              Replace <span style={{ color:'#fbbf24' }}>{'  {ENTITY_NAME}  '}</span> tokens before sending to Claude Code
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
