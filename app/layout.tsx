import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, Poppins, Great_Vibes } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import CursorTrail from '@/components/CursorTrail'
import './globals.css'

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: ['400', '500', '600', '700'] });
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: ['400'] });

export const metadata: Metadata = {
  title: 'To My Chikku',
  description: 'A Little Something From the Heart',
  generator: 'v0.app',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} font-sans antialiased`}>
        <CursorTrail />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
