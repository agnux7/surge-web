'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function Plans() {
  const { t } = useLanguage()
  const { starter, growth } = t.plans

  return (
    <section id="plans" className="bg-[#070708] px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.plans.title}</h2>
          <p className="mt-3 text-slate-400">{t.plans.sub}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Starter */}
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-white/20">
            <div className="mb-6">
              <h3 className="text-base font-semibold text-slate-400">{starter.name}</h3>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-5xl font-bold tracking-tight text-white">{starter.price}</span>
                <span className="mb-2 text-sm text-slate-500">{starter.period}</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{starter.desc}</p>
            </div>

            <ul className="mb-8 flex-1 space-y-3">
              {starter.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'w-full justify-center border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/25'
              )}
            >
              {starter.cta}
            </a>
          </div>

          {/* Growth */}
          <div className="relative flex flex-col rounded-2xl border border-violet-500/50 bg-gradient-to-b from-indigo-950/60 to-[#070708] p-8 shadow-xl shadow-violet-500/10 transition-all duration-300 hover:border-violet-400/60 hover:shadow-violet-500/20">
            {/* Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-violet-500/5" />

            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-violet-500/30">
                {growth.badge}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-base font-semibold text-violet-300">{growth.name}</h3>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-5xl font-bold tracking-tight text-white">{growth.price}</span>
                <span className="mb-2 text-sm text-slate-500">{growth.period}</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{growth.desc}</p>
            </div>

            <ul className="mb-8 flex-1 space-y-3">
              {growth.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={cn(
                buttonVariants(),
                'relative w-full justify-center bg-violet-600 text-white shadow-lg shadow-violet-500/25 hover:bg-violet-500'
              )}
            >
              {growth.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
