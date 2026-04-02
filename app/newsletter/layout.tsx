import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Join Our Email List | The Home Guide Network',
  description: 'Get practical homeowner guides, seasonal checklists, and maintenance reminders from The Home Guide Network.',
  alternates: { canonical: 'https://thehome.guide/newsletter' },
}

export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
