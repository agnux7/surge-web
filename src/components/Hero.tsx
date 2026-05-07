'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { ArrowRight, Zap } from 'lucide-react'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#070708] px-6 pt-20 text-center">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-[140px]" />
        <div className="absolute left-2/3 top-2/3 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[100px]" />
        <div className="absolute left-1/4 top-2/3 h-[250px] w-[250px] rounded-full bg-cyan-500/8 blur-[100px]" />
      </div>

      <div className="relative z-10 flex max-w-3xl flex-col items-center gap-8">
        {/* Badge */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 shadow-lg shadow-violet-500/10">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500" />
            </span>
            {t.hero.badge}
          </span>
        </div>

        {/* Headline */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              {t.hero.headline1}
            </span>
            <br />
            <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {t.hero.headline2}
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both max-w-xl text-lg leading-relaxed text-slate-400">
          {t.hero.sub}
        </p>

        {/* CTAs */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both flex flex-col gap-3 sm:flex-row">
          <a
            href="#plans"
            className={cn(
              buttonVariants({ size: 'lg' }),
              'group gap-2 bg-violet-600 px-8 text-white shadow-lg shadow-violet-500/25 hover:bg-violet-500'
            )}
          >
            {t.hero.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#how"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'border-white/15 bg-white/5 px-8 text-white backdrop-blur-sm hover:bg-white/10 hover:border-white/25'
            )}
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        {/* Trust row */}
        <div className="animate-in fade-in duration-700 delay-700 fill-mode-both flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            No code needed
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            48h delivery
          </span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-violet-400" />
            Bilingual EN / ES
          </span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#070708] to-transparent" />
    </section>
  )
}
