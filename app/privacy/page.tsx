import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | The Home Guide Network',
  description: 'Privacy policy for The Home Guide Network.',
  alternates: { canonical: 'https://thehome.guide/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className='py-12 md:py-16'>
        <article className='container-custom max-w-3xl mx-auto'>
          <h1 className='text-3xl md:text-4xl font-extrabold text-slate-900 mb-6'>Privacy Policy</h1>
          <p className='text-slate-600 text-base leading-relaxed mb-4'>
            This privacy policy describes how The Home Guide Network collects, uses, and protects information when you visit our websites.
          </p>
          <p className='text-slate-500 text-sm leading-relaxed mb-4'>
            This page is a placeholder. A complete privacy policy covering data collection practices, cookie usage, third-party services, and your rights will be published here shortly.
          </p>
          <p className='text-slate-500 text-sm leading-relaxed'>
            If you have questions about our privacy practices, please <a href='/contact' className='text-blue-600 hover:underline'>contact us</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
