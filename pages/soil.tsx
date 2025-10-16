import Head from 'next/head'
import { useEffect, useMemo, useState } from 'react'

export default function Soil() {
  const [value, setValue] = useState<number>(50)

  useEffect(() => {
    try {
      const url = new URL(window.location.href)
      const v = url.searchParams.get('v')
      if (v != null) setValue(Math.max(0, Math.min(100, Math.round(Number(v)||0))))
    } catch {}
  }, [])

  useEffect(() => {
    const n = Math.max(0, Math.min(100, Math.round(value)))
    const url = new URL(window.location.href)
    url.searchParams.set('v', String(n))
    window.history.replaceState({}, '', url)
  }, [value])

  const badge = useMemo(() => {
    if (value >= 80) return 'Very Wet'
    if (value >= 60) return 'Wet'
    if (value >= 40) return 'Moist'
    return 'Dry'
  }, [value])

  return (
    <>
      <Head>
        <title>Soil Moisture</title>
        <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
        <meta name="soil-moisture" content={String(value)} />
      </Head>
      <header className="h">
        <div className="title">Soil Moisture</div>
        <div className="sub">Mobile control page • Share this URL</div>
      </header>
      <main className="container">
        <div className="card">
          <div className="row">
            <div>
              <div className="sub">Current value</div>
              <div className="value">{value}%</div>
            </div>
            <span className="badge">{badge}</span>
          </div>
          <input
            className="slider"
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
          <div className="actions">
            {[25,50,75,90].map(p => (
              <button key={p} className="btn" onClick={() => setValue(p)}>{p}%</button>
            ))}
          </div>
          <div className="footer">
            This page exposes the value in the meta tag and the URL query <code>?v=NN</code>.
          </div>
          <div className="footer link">{typeof window!== 'undefined' ? window.location.href : ''}</div>
        </div>
      </main>
    </>
  )
}
