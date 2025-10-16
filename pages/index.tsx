import Link from 'next/link'

export default function Home() {
  return (
    <main className="container">
      <div className="card">
        <h1 className="title">Remote Soil Control</h1>
        <p className="sub">Use the Soil page to set the current moisture value.</p>
        <p><Link className="btn" href="/soil">Go to Soil</Link></p>
      </div>
    </main>
  )
}
