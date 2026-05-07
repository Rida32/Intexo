import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { FontSetup } from '@/components/font-setup'

export const metadata: Metadata = {
  title: 'Intexo Metalli - Valorizzazione Rottami Metallici e Demolizioni Industriali',
  description: 'INTEXO S.r.l. - Specialisti nella lavorazione e valorizzazione di rottami metallici, alluminio e metalli non ferrosi. Demolizioni industriali e servizi conto terzi.',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
  },
}

import { Toaster } from "sonner"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it">
      <head>
        <FontSetup />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Toaster 
          position="bottom-right"
          expand={false}
          richColors={false}
          theme="light"
          toastOptions={{
            style: {
              background: '#ffffff',
              color: '#111827',
              borderRadius: '12px',
              border: '1px solid #f3f4f6',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
              padding: '12px 16px',
            },
          }}
        />
        <Analytics />
      </body>
    </html>
  )
}
