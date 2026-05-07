'use client'

import { useLanguage } from '@/context/LanguageContext'
import { MessageSquare, Layers, Globe } from 'lucide-react'

const icons = [MessageSquare, Layers, Globe]

export default function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section id="how" className="bg-[#070708] px-6 py-28">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.how.title}</h2>
          <p className="mt-3 text-slate-400">{t.how.sub}</p>
        </div>

        {/* Step numbers with connecting line */}
        <div className="relative mx-auto mb-8 hidden max-w-3xl md:block">
          <div className="absolute left-[16.667%] right-[16.667%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-fuchsia-500/30 via-violet-500/30 to-cyan-500/30" />
          <div className="relative grid grid-cols-3">
            {t.how.steps.map((step, i) => (
              <div key={step.num} className="flex justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/40 bg-[#0e0e10] ring-4 ring-slate-950">
                  <span className="text-sm font-bold text-violet-400">{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {t.how.steps.map((step, i) => {
            const Icon = icons[i]
            return (
              <div
                key={step.num}
                className="group relative rounded-2xl border border-white/8 bg-white/[0.03] p-8 transition-all duration-300 hover:border-violet-500/40 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-violet-500/5"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400 transition-colors group-hover:border-violet-500/50 group-hover:bg-fuchsia-500/15">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mb-3 block text-4xl font-bold text-violet-500/20 transition-colors group-hover:text-violet-500/35">
                  {step.num}
                </span>
                <h3 className="mb-3 text-base font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
