import Link from 'next/link'
import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'The Home Guide Network — Independent Expert Guides for Homeowners',
  description: 'The Home Guide Network — independent expert guides for homeowners covering garages, basements, septic systems, and wells.',
  alternates: {
    canonical: 'https://thehome.guide',
  },
  openGraph: {
    title: 'The Home Guide Network',
    description: 'Independent expert guides for homeowners covering garages, basements, septic systems, and wells.',
    url: 'https://thehome.guide',
    siteName: 'The Home Guide Network',
    type: 'website',
  },
}

const sites = [
  {
    name: 'The Garage Guide',
    url: 'https://thegarage.guide',
    description: 'Garage doors, flooring, workshops, storage, and everything in between.',
    color: '#C45B3B',
    icon: (
      <svg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <rect x='4' y='12' width='24' height='16' rx='1' stroke='currentColor' strokeWidth='2' fill='none' />
        <path d='M4 12L16 4l12 8' stroke='currentColor' strokeWidth='2' fill='none' />
        <line x1='4' y1='17' x2='28' y2='17' stroke='currentColor' strokeWidth='1.5' />
        <line x1='4' y1='22' x2='28' y2='22' stroke='currentColor' strokeWidth='1.5' />
      </svg>
    ),
  },
  {
    name: 'The Basement Guide',
    url: 'https://thebasement.guide',
    description: 'Waterproofing, finishing, egress, and basement system maintenance.',
    color: '#2563EB',
    icon: (
      <svg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <rect x='6' y='4' width='20' height='24' rx='1' stroke='currentColor' strokeWidth='2' fill='none' />
        <line x1='6' y1='16' x2='26' y2='16' stroke='currentColor' strokeWidth='2' />
        <rect x='13' y='18' width='6' height='10' rx='0.5' stroke='currentColor' strokeWidth='1.5' fill='none' />
      </svg>
    ),
  },
  {
    name: 'The Septic Guide',
    url: 'https://theseptic.guide',
    description: 'Septic systems, maintenance schedules, costs, and troubleshooting.',
    color: '#7C3AED',
    icon: (
      <svg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <ellipse cx='16' cy='22' rx='12' ry='6' stroke='currentColor' strokeWidth='2' fill='none' />
        <path d='M4 22V14c0-3.3 5.4-6 12-6s12 2.7 12 6v8' stroke='currentColor' strokeWidth='2' fill='none' />
        <ellipse cx='16' cy='14' rx='12' ry='6' stroke='currentColor' strokeWidth='2' fill='none' />
      </svg>
    ),
  },
  {
    name: 'The Well Guide',
    url: 'https://www.thewell.guide',
    description: 'Well pumps, water quality, pressure systems, and well maintenance.',
    color: '#1D9E75',
    icon: (
      <svg width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path d='M16 4C16 4 6 16 6 22c0 5.5 4.5 8 10 8s10-2.5 10-8c0-6-10-18-10-18z' stroke='currentColor' strokeWidth='2' fill='none' strokeLinejoin='round' />
        <path d='M12 24c0 0 1 3 4 3' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' opacity='0.6' />
      </svg>
    ),
  },
]

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className='bg-slate-900 text-white py-20 md:py-28'>
          <div className='container-custom text-center'>
            <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight mb-4'>The Home Guide Network</h1>
            <p className='text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-6'>
              Independent, research-backed guides for the systems that matter most in your home.
            </p>
            <p className='text-sm text-slate-400 max-w-xl mx-auto leading-relaxed'>
              We publish in-depth guides for homeowners on the topics most home improvement sites treat as afterthoughts. No ads, no sponsored content, no contractor kickbacks. Just thorough, accurate information written to help you make better decisions about your home.
            </p>
          </div>
        </section>

        {/* Site Tiles */}
        <section className='py-16 md:py-20'>
          <div className='container-custom'>
            <h2 className='text-2xl md:text-3xl font-bold text-center text-slate-900 mb-10'>Our Guides</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
              {sites.map((site) => (
                <a
                  key={site.name}
                  href={site.url}
                  className='group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-slate-300 transition-all duration-200'
                >
                  <div className='flex items-start gap-4'>
                    <div className='flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center' style={{ backgroundColor: site.color + '12', color: site.color }}>
                      {site.icon}
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors'>{site.name}</h3>
                      <p className='text-sm text-slate-500 mt-1 leading-relaxed'>{site.description}</p>
                      <span className='inline-flex items-center gap-1 text-sm font-medium mt-3 transition-colors' style={{ color: site.color }}>
                        Visit Guide
                        <svg width='14' height='14' viewBox='0 0 16 16' fill='none'>
                          <path d='M6 4l4 4-4 4' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Email Signup */}
        <section className='bg-slate-100 py-16'>
          <div className='container-custom text-center'>
            <h2 className='text-2xl md:text-3xl font-bold text-slate-900 mb-3'>Get Homeowner Tips in Your Inbox</h2>
            <p className='text-slate-500 max-w-lg mx-auto mb-8'>
              Practical guides, seasonal checklists, and maintenance reminders from across the network. No spam, unsubscribe anytime.
            </p>
            <Link
              href='/newsletter'
              className='inline-block bg-slate-900 text-white font-semibold px-8 py-3 rounded-lg hover:bg-slate-800 transition-colors'
            >
              Join the Email List
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
