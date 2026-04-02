'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '' })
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
        <div className='container-custom max-w-2xl mx-auto'>
          <h1 className='text-3xl md:text-4xl font-extrabold text-slate-900 mb-4'>Contact</h1>
          <p className='text-slate-600 text-base leading-relaxed mb-2'>
            For press inquiries, editorial questions, partnership requests, or corrections to our content, use the form below.
          </p>
          <p className='text-slate-500 text-sm mb-8'>
            We do not respond to requests for sponsored content, paid links, or contractor referral arrangements.
          </p>

          {status === 'sent' ? (
            <div className='bg-green-50 border border-green-200 rounded-lg p-6 text-center'>
              <p className='text-green-800 font-semibold'>Message sent successfully.</p>
              <p className='text-green-600 text-sm mt-1'>We will get back to you as soon as possible.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='space-y-5'>
              <div>
                <label htmlFor='name' className='block text-sm font-medium text-slate-700 mb-1'>Name</label>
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
              <div>
                <label htmlFor='subject' className='block text-sm font-medium text-slate-700 mb-1'>Subject</label>
                <input
                  type='text' id='subject' required
                  value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <div>
                <label htmlFor='message' className='block text-sm font-medium text-slate-700 mb-1'>Message</label>
                <textarea
                  id='message' required rows={5}
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                />
              </div>
              <button
                type='submit'
                disabled={status === 'sending'}
                className='w-full bg-slate-900 text-white font-semibold py-3 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50'
              >
                {status === 'sending' ? 'Sending...' : 'Submit'}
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
