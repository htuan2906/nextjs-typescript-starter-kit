import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Next.js TypeScript Starter Kit',
    template: '%s | Next.js TypeScript Starter Kit',
  },
  description: 'Production-ready Next.js 15 + TypeScript + Tailwind starter kit with auth, database, testing, and CI/CD',
  keywords: ['Next.js', 'TypeScript', 'Tailwind', 'React', 'Starter Kit', 'Boilerplate'],
  authors: [{ name: 'Developer' }],
  creator: 'Developer',
  publisher: 'Developer',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://starterkit.dev',
    siteName: 'Next.js TypeScript Starter Kit',
    title: 'Next.js TypeScript Starter Kit',
    description: 'Production-ready Next.js 15 + TypeScript + Tailwind starter kit',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Next.js TypeScript Starter Kit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next.js TypeScript Starter Kit',
    description: 'Production-ready Next.js 15 + TypeScript + Tailwind starter kit',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}