import { useState } from 'react'

export default function CopyButton({ text, color }) {
  const [ok, setOk] = useState(false)
  const go = () => navigator.clipboard.writeText(text).then(() => {
    setOk(true); setTimeout(() => setOk(false), 1800)
  })

  return (
    <button onClick={go} style={{
      flex:1, padding:'8px 16px', borderRadius:6,
      background: ok ? '#22c55e18' : `${color}18`,
      border:`1px solid ${ok ? '#22c55e40' : color + '40'}`,
      color: ok ? '#4ade80' : color,
      cursor:'pointer', fontSize:12, fontWeight:600,
      transition:'all .2s', fontFamily:'inherit',
    }}>
      {ok ? '✓ Copied!' : '⎘  Copy Prompt'}
    </button>
  )
}
