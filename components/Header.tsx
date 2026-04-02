import Link from 'next/link'

export default function Header() {
  return (
    <header className='bg-white border-b border-slate-200 sticky top-0 z-50'>
      <div className='container-custom'>
        <div className='flex items-center justify-between h-16'>
          <Link href='/' className='flex items-center gap-2'>
            <svg width='28' height='28' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' aria-label='The Home Guide Network'>
              <path d='M16 3L2 14h4v13h8v-8h4v8h8V14h4L16 3z' fill='#1A1A2E' />
              <rect x='13' y='10' width='6' height='5' rx='0.5' fill='#FAFAFA' />
            </svg>
            <span className='text-lg font-bold text-slate-900 tracking-tight'>
              The <span className='text-blue-600'>Home</span> Guide
            </span>
          </Link>
          <nav className='hidden md:flex items-center gap-6'>
            <Link href='/about' className='text-sm text-slate-600 hover:text-slate-900 transition-colors'>About</Link>
            <Link href='/contact' className='text-sm text-slate-600 hover:text-slate-900 transition-colors'>Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
