'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function ForWho() {
  const { t } = useLanguage()

  return (
    <section className="bg-[#0e0e10]/50 px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.forWho.title}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.forWho.items.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition-all duration-300 hover:border-violet-500/40 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-violet-500/5 hover:-translate-y-1"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/5 blur-2xl transition-all duration-500 group-hover:bg-fuchsia-500/15" />
              <span className="mb-5 block text-4xl">{item.icon}</span>
              <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
