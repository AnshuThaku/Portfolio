import { useEffect, useState } from 'react'

export default function PageLoader({ onDone }) {
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    // Start fade-out after 1.4s
    const t1 = setTimeout(() => setHiding(true), 1400)
    // Notify parent after fade completes (0.6s transition)
    const t2 = setTimeout(() => onDone?.(), 2000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  return (
    <div className={`page-loader ${hiding ? 'page-loader--out' : ''}`}>
      <div className="page-loader__inner">
        <div className="page-loader__logo">&lt;AK /&gt;</div>
        <div className="page-loader__bar">
          <div className="page-loader__fill" />
        </div>
        <p className="page-loader__label">Loading portfolio…</p>
      </div>
    </div>
  )
}
