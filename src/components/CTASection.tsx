'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  const { t } = useLanguage()
  const c = t.finalCta

  return (
    <section className="relative overflow-hidden bg-[#070708] px-6 py-28">
      {/* Layered glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[250px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-[80px]" />
      </div>

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{c.title}</h2>
        <p className="mt-5 text-lg text-slate-400">{c.sub}</p>
        <a
          href="#contact"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'group mt-10 gap-2 bg-violet-600 px-10 text-white shadow-xl shadow-violet-500/30 hover:bg-violet-500'
          )}
        >
          {c.btn}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  )
}
