'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NewsletterPage() {
  const [form, setForm] = useState({ name: '', email: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: 'Newsletter signup',
          message: `Newsletter signup from ${form.name} (${form.email})`,
        }),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <Header />
      <main className='py-12 md:py-16'>
        <div className='container-custom max-w-xl mx-auto text-center'>
          <h1 className='text-3xl md:text-4xl font-extrabold text-slate-900 mb-4'>Join Our Email List</h1>
          <p className='text-slate-600 text-base leading-relaxed mb-2'>
            Practical guides, seasonal checklists, and maintenance reminders from The Garage Guide, The Basement Guide, The Septic Guide, and The Well Guide &mdash; delivered to your inbox.
          </p>
          <p className='text-slate-500 text-sm mb-8'>No spam. No contractor pitches. Unsubscribe anytime.</p>

          {status === 'sent' ? (
            <div className='bg-green-50 border border-green-200 rounded-lg p-6'>
              <p className='text-green-800 font-semibold'>You&apos;re on the list.</p>
              <p className='text-green-600 text-sm mt-1'>We&apos;ll be in touch with useful homeowner guides.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='space-y-4 text-left'>
              <div>
                <label htmlFor='name' className='block text-sm font-medium text-slate-700 mb-1'>First Name</label>
                <input
                  type='text' id='name' required
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <div>
                <label htmlFor='email' className='block text-sm font-medium text-slate-700 mb-1'>Email</label>
                <input
                  type='email' id='email' required
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <button
                type='submit'
                disabled={status === 'sending'}
                className='w-full bg-slate-900 text-white font-semibold py-3 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50'
              >
                {status === 'sending' ? 'Joining...' : 'Join the List'}
              </button>
              {status === 'error' && (
                <p className='text-red-600 text-sm text-center'>Something went wrong. Please try again.</p>
              )}
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
