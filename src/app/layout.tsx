import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Mi App',
    template: '%s | Mi App',
  },
  description: 'Aplicación construida con Next.js 16 y Supabase',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col bg-gray-950 text-white`}
      >
        <Navbar />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>

        <footer className="mt-auto border-t border-gray-800 bg-gray-900 px-4 py-4 text-center text-xs text-gray-500 sm:py-6 sm:text-sm">
          © {new Date().getFullYear()} Mi App. Todos los derechos reservados.
        </footer>
      </body>
    </html>
  )
}