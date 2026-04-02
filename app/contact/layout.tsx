import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | The Home Guide Network',
  description: 'Contact The Home Guide Network for press inquiries, editorial questions, or partnership requests.',
  alternates: { canonical: 'https://thehome.guide/contact' },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
