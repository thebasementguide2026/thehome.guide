import Link from 'next/link'

export default function Footer() {
  return (
    <footer className='bg-slate-900 text-white'>
      <div className='container-custom py-12'>
        <div className='max-w-2xl mx-auto text-center'>
          <p className='text-sm text-slate-400 leading-relaxed mb-6'>
            The Home Guide Network is an independent publishing company. We are not affiliated with any contractor, manufacturer, or service provider. Content is researched and maintained by our editorial team.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4 text-sm'>
            <Link href='/about' className='text-slate-400 hover:text-white transition-colors'>About</Link>
            <span className='text-slate-600'>|</span>
            <Link href='/about' className='text-slate-400 hover:text-white transition-colors'>Methodology</Link>
            <span className='text-slate-600'>|</span>
            <Link href='/contact' className='text-slate-400 hover:text-white transition-colors'>Contact</Link>
            <span className='text-slate-600'>|</span>
            <Link href='/privacy' className='text-slate-400 hover:text-white transition-colors'>Privacy Policy</Link>
            <span className='text-slate-600'>|</span>
            <Link href='/terms' className='text-slate-400 hover:text-white transition-colors'>Terms of Use</Link>
          </div>
          <p className='text-xs text-slate-500 mt-8'>&copy; {new Date().getFullYear()} The Home Guide Network. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
