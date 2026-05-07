'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-white/8 bg-[#070708] px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-xs font-black text-white">
            S
          </span>
          <div>
            <span className="font-bold text-white">Surge</span>
            <p className="mt-0.5 text-xs text-slate-500">{t.footer.tagline}</p>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-xs text-slate-500">
          <a href="#how" className="transition-colors hover:text-slate-300">{t.nav.howItWorks}</a>
          <a href="#plans" className="transition-colors hover:text-slate-300">{t.nav.plans}</a>
          <a href="#contact" className="transition-colors hover:text-slate-300">{t.nav.contact}</a>
        </nav>

        <p className="text-xs text-slate-600">{t.footer.rights}</p>
      </div>
    </footer>
  )
}
