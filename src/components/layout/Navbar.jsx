import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, MessageCircleMore } from 'lucide-react'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'POS Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b border-slate-200/80 transition-all duration-200 ${
        isScrolled ? 'bg-white/90 shadow-sm backdrop-blur-md' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            <Menu size={20} />
          </button>

          <Link to="/" className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            LIXTEQ
          </Link>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-emerald-600 ${isActive ? 'text-emerald-700' : 'text-slate-600'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/94787777810"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 sm:inline-flex"
          >
            <MessageCircleMore size={16} />
            WhatsApp
          </a>
        </div>
      </nav>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-slate-700 hover:bg-slate-50'}`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <a
              href="https://wa.me/947XXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950"
            >
              <MessageCircleMore size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
