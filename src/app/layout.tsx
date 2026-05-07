import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Surge — Landing pages that convert',
  description: 'Custom, bilingual landing pages for entrepreneurs and growing businesses. Delivered in 48 hours.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#070708]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
