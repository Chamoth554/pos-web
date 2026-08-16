import { useEffect } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact | POS MART'
  }, [])

  return (
    <div className="bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Contact</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Talk to our team</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <Phone className="text-emerald-600" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">Phone</h2>
            <p className="mt-2 text-slate-600">+94 78 777 7810</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <Mail className="text-emerald-600" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">Email</h2>
            <p className="mt-2 text-slate-600">info@lixteq.com</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <MessageCircle className="text-emerald-600" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">WhatsApp</h2>
            <p className="mt-2 text-slate-600">0787777810</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 text-slate-900">
            <MapPin className="text-emerald-600" />
            <p className="font-semibold">Colombo, Sri Lanka</p>
          </div>
        </div>
      </div>
    </div>
  )
}
