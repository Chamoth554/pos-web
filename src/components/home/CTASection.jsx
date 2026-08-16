import Button from '../common/Button'
import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="bg-emerald-500 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900/80">Get Started</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Ready for a Complete POS Solution?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-900/80">
          Explore our packages or contact us to find the perfect setup for your business.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/packages">
            <Button variant="secondary" className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 hover:bg-slate-100">
              View Packages
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary" className="rounded-xl border border-slate-900/10 bg-transparent text-slate-950 hover:bg-slate-900 hover:text-white">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

