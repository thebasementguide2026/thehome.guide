import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    const RESEND_KEY = process.env.RESEND_KEY || 're_ZiUbQzxv_7Wj3zmYxRPbJzLKx8RoFE1CD'

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: 'The Home Guide Network <onboarding@resend.dev>',
        to: 'thebasementguide@gmail.com',
        reply_to: email,
        subject: `${subject || 'Contact form'}: ${name} via The Home Guide Network`,
        text: `Name: ${name}\nEmail: ${email}\n\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
      }),
    })

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      console.error('Resend error:', errorData)
      throw new Error('Failed to send message')
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    )
  }
}
