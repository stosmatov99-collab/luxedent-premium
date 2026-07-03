import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Figtree } from 'next/font/google'
import './globals.css'

const displayFont = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const bodyFont = Figtree({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'LuxeDent — Premium Dental Care',
  description:
    'LuxeDent is a premium dental clinic offering world-class cosmetic, restorative, and preventive dentistry in a serene, luxury environment.',
  generator: 'v0.app',
  keywords: [
    'dental clinic',
    'cosmetic dentistry',
    'dental implants',
    'veneers',
    'premium dentistry',
  ],
  openGraph: {
    title: 'LuxeDent — Premium Dental Care',
    description:
      'World-class dentistry in a serene, luxury environment. Cosmetic, restorative, and preventive care.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ee',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
