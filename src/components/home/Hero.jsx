import { ArrowRight, CheckCircle, Monitor, ScanLine, Printer, Wallet, MonitorCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'

const trustIndicators = [
  'Complete POS Solutions',
  'Installation Support',
  'Business Ready',
  'Local Support',
]

const highlightItems = [
  { name: 'PC', icon: MonitorCheck },
  { name: 'Monitor', icon: Monitor },
  { name: 'Barcode Scanner', icon: ScanLine },
  { name: 'Cash Drawer', icon: Wallet },
  { name: 'Thermal Printer', icon: Printer },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.12),_transparent_30%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="mb-4 inline-flex w-fit items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Trusted by Sri Lankan retailers
          </p>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Complete POS Solutions for Your Business
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Reliable POS hardware, complete billing systems and offline POS software for modern Sri Lankan businesses.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/packages">
              <Button size="lg" variant="accent" className="w-full sm:w-auto">
                Shop POS Packages
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustIndicators.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <CheckCircle size={18} className="text-emerald-600" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-xl rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 text-white shadow-inner">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Business Setup</p>
                  <h2 className="mt-2 text-2xl font-bold">Retail POS Station</h2>
                </div>
                <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                  Ready
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-800/80 p-4">
                  <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-slate-700/60 text-emerald-300">
                    <Monitor size={42} />
                  </div>
                  <p className="text-sm font-medium text-slate-300">22&quot; Monitor</p>
                </div>
                <div className="rounded-2xl bg-slate-800/80 p-4">
                  <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-slate-700/60 text-emerald-300">
                    <Printer size={42} />
                  </div>
                  <p className="text-sm font-medium text-slate-300">Thermal Receipt Printer</p>
                </div>
                <div className="rounded-2xl bg-slate-800/80 p-4">
                  <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-slate-700/60 text-emerald-300">
                    <ScanLine size={42} />
                  </div>
                  <p className="text-sm font-medium text-slate-300">Barcode Scanner</p>
                </div>
                <div className="rounded-2xl bg-slate-800/80 p-4">
                  <div className="mb-3 flex h-24 items-center justify-center rounded-xl bg-slate-700/60 text-emerald-300">
                    <Wallet size={42} />
                  </div>
                  <p className="text-sm font-medium text-slate-300">Cash Drawer</p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800/80 px-4 py-3">
                <span className="text-sm text-slate-300">Complete retail bundle</span>
                <Link to="/packages" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300">
                  View <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {highlightItems.map(({ name, icon: Icon }) => (
                <div key={name} className="rounded-2xl border border-slate-200 bg-white px-3 py-4 text-center shadow-sm">
                  <Icon size={20} className="mx-auto text-slate-700" />
                  <p className="mt-2 text-[11px] font-medium text-slate-600">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
