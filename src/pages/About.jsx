import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    document.title = 'About Us | POS MART'
  }, [])

  return (
    <div className="bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">About us</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Built for Sri Lankan businesses</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            LIXTEQ provides trusted POS hardware, complete retail systems, and practical software for modern Sri Lankan shops, supermarkets, restaurants, pharmacies, and service businesses.
          </p>
          <p className="mt-4 text-base leading-7 text-slate-600">
            We help businesses improve checkout speed, inventory handling, customer service, and day-to-day operations with reliable systems designed for local conditions.
          </p>
        </div>
      </div>
    </div>
  )
}
