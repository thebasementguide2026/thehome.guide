import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Home Guide Network',
  description: 'The Home Guide Network — independent expert guides for homeowners covering garages, basements, septic systems, and wells.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
