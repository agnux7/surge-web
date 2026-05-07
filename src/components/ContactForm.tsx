'use client'

import { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { CheckCircle, Send } from 'lucide-react'

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all focus:border-violet-500/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/20'

export default function ContactForm() {
  const { t } = useLanguage()
  const c = t.contact
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', business: '', plan: '' })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="bg-[#0e0e10]/40 px-6 py-28">
      <div className="mx-auto max-w-xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">{c.title}</h2>
          <p className="mt-3 text-slate-400">{c.sub}</p>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-10 text-center">
            <CheckCircle className="h-10 w-10 text-violet-400" />
            <p className="text-violet-300">{c.success}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">{c.name}</label>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">{c.email}</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">{c.plan}</label>
              <select
                name="plan"
                required
                value={form.plan}
                onChange={handleChange}
                className={cn(inputClass, 'bg-[#0e0e10]')}
              >
                <option value="">—</option>
                <option value="starter">{c.planStarter}</option>
                <option value="growth">{c.planGrowth}</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-slate-400">{c.business}</label>
              <textarea
                name="business"
                required
                rows={4}
                value={form.business}
                onChange={handleChange}
                className={cn(inputClass, 'resize-none')}
              />
            </div>

            <button
              type="submit"
              className={cn(
                buttonVariants(),
                'w-full justify-center gap-2 bg-violet-600 text-white shadow-lg shadow-violet-500/20 hover:bg-violet-500'
              )}
            >
              <Send className="h-4 w-4" />
              {c.send}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
