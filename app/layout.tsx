import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Diego Oliver | Memory Map',
  description: 'Entrando a mi mente - AI Engineer, investigador y constructor de sistemas con impacto.',
  keywords: ['AI Engineer', 'Machine Learning', 'Portfolio', 'Diego Oliver'],
  authors: [{ name: 'Diego Oliver' }],
  openGraph: {
    title: 'Diego Oliver | Memory Map',
    description: 'Entrando a mi mente - AI Engineer, investigador y constructor de sistemas con impacto.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-bg-primary text-text-primary min-h-screen">
        <div className="noise-bg" />
        <div className="vignette" />
        {children}
      </body>
    </html>
  )
}
