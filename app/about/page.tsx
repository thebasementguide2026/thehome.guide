import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About The Home Guide Network',
  description: 'How The Home Guide Network researches, writes, and maintains its four homeowner guide properties.',
  alternates: { canonical: 'https://thehome.guide/about' },
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className='py-12 md:py-16'>
        <article className='container-custom max-w-3xl mx-auto'>
          <h1 className='text-3xl md:text-4xl font-extrabold text-slate-900 mb-8'>About The Home Guide Network</h1>

          <p className='text-slate-600 text-base leading-relaxed mb-6'>
            The Home Guide Network publishes four independent guide sites for homeowners: The Garage Guide, The Basement Guide, The Septic Guide, and The Well Guide.
          </p>

          <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-4'>Who We Are</h2>
          <p className='text-slate-600 text-base leading-relaxed mb-4'>
            We are an independent editorial team focused on home systems that most homeowners know little about until something goes wrong. Garage door springs. Septic drain fields. Well pressure tanks. Basement waterproofing. These are not glamorous topics, but they are expensive problems when they fail and preventable problems when you understand them.
          </p>
          <p className='text-slate-600 text-base leading-relaxed mb-6'>
            We do not sell products, accept advertising, or take payments from contractors or service providers. Our only goal is to give homeowners the information they need to make confident, informed decisions.
          </p>

          <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-4'>How We Research</h2>
          <p className='text-slate-600 text-base leading-relaxed mb-4'>Every guide we publish follows the same process:</p>
          <ul className='space-y-3 mb-6'>
            <li className='text-slate-600 text-base leading-relaxed pl-4 border-l-2 border-slate-300'>
              <strong>Primary sources first.</strong> We start with manufacturer documentation, building codes, and agency guidelines (EPA, DOE, CPSC, NFPA) before consulting secondary sources.
            </li>
            <li className='text-slate-600 text-base leading-relaxed pl-4 border-l-2 border-slate-300'>
              <strong>Expert review.</strong> Technical articles covering electrical, plumbing, structural, or mechanical systems are reviewed against licensed professional standards before publication.
            </li>
            <li className='text-slate-600 text-base leading-relaxed pl-4 border-l-2 border-slate-300'>
              <strong>Cost data.</strong> All cost ranges are sourced from contractor surveys, industry data, and verified homeowner project reports. We update cost data annually.
            </li>
            <li className='text-slate-600 text-base leading-relaxed pl-4 border-l-2 border-slate-300'>
              <strong>No affiliate pressure.</strong> We recommend products and services based on performance and value, not commission rates. Some links may be affiliate links, which are disclosed per our affiliate disclosure policy.
            </li>
          </ul>

          <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-4'>How We Maintain Our Guides</h2>
          <p className='text-slate-600 text-base leading-relaxed mb-4'>
            Home improvement information changes. Building codes update. Product lines change. Labor costs shift. We review every guide on a rolling annual schedule and update content when:
          </p>
          <ul className='list-disc pl-6 space-y-2 mb-6'>
            <li className='text-slate-600 text-base'>Building codes or agency guidelines change</li>
            <li className='text-slate-600 text-base'>Cost data shifts significantly from current ranges</li>
            <li className='text-slate-600 text-base'>New products or methods emerge that change best practices</li>
            <li className='text-slate-600 text-base'>Reader questions reveal gaps in our existing coverage</li>
          </ul>
          <p className='text-slate-600 text-base leading-relaxed mb-6'>
            Each guide displays its last updated date so you can assess currency.
          </p>

          <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-4'>Our Sites</h2>
          <div className='space-y-3'>
            <div className='flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg'>
              <span className='font-semibold text-slate-900'>The Garage Guide</span>
              <span className='text-slate-400'>&mdash;</span>
              <a href='https://thegarage.guide' className='text-blue-600 hover:underline text-sm'>thegarage.guide</a>
            </div>
            <div className='flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg'>
              <span className='font-semibold text-slate-900'>The Basement Guide</span>
              <span className='text-slate-400'>&mdash;</span>
              <a href='https://thebasement.guide' className='text-blue-600 hover:underline text-sm'>thebasement.guide</a>
            </div>
            <div className='flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg'>
              <span className='font-semibold text-slate-900'>The Septic Guide</span>
              <span className='text-slate-400'>&mdash;</span>
              <a href='https://theseptic.guide' className='text-blue-600 hover:underline text-sm'>theseptic.guide</a>
            </div>
            <div className='flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg'>
              <span className='font-semibold text-slate-900'>The Well Guide</span>
              <span className='text-slate-400'>&mdash;</span>
              <a href='https://www.thewell.guide' className='text-blue-600 hover:underline text-sm'>thewell.guide</a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
