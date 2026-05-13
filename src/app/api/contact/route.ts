import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'

let _resend: import('resend').Resend | null = null
function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY)
  return _resend
}

const contactSchema = z.object({
  name: z.string().min(1, 'Please tell me your name.'),
  email: z.string().email('A valid email so I can reply.'),
  phone: z.string().optional(),
  service: z.enum(['walking', 'sitting', 'visits', 'other'], {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  postcode: z.string().optional(),
  dates: z.string().optional(),
  message: z.string().min(10, 'A few more details would help (10+ chars).'),
})

// Simple in-memory rate limiting (resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5 // requests per window
const RATE_WINDOW = 60 * 60 * 1000 // 1 hour

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)
  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW })
    return true
  }
  if (record.count >= RATE_LIMIT) return false
  record.count++
  return true
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') ?? 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const result = contactSchema.safeParse(body)
  if (!result.success) {
    const errors = result.error.flatten().fieldErrors
    return NextResponse.json({ error: 'Validation failed.', errors }, { status: 422 })
  }

  const { name, email, phone, service, postcode, dates, message } = result.data
  const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@niamhspetcare.co.uk'

  const serviceLabels: Record<string, string> = {
    walking: 'Dog walking',
    sitting: 'Pet sitting (overnight)',
    visits: 'Pet visits',
    other: 'Not sure yet',
  }

  try {
    await getResend().emails.send({
      from: "Niamh's Pet Care Website <noreply@niamhspetcare.co.uk>",
      to: toEmail,
      replyTo: email,
      subject: `New enquiry from ${name} — ${serviceLabels[service]}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; color: #2A2218;">
          <h2 style="color: #9F5238;">New enquiry from your website</h2>
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Name</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;">${name}</td></tr>
            <tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Email</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><a href="mailto:${email}">${email}</a></td></tr>
            ${phone ? `<tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Phone</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;">${phone}</td></tr>` : ''}
            <tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Service</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;">${serviceLabels[service]}</td></tr>
            ${postcode ? `<tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Postcode</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;">${postcode}</td></tr>` : ''}
            ${dates ? `<tr><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;"><strong>Dates</strong></td><td style="padding:8px 0; border-bottom:1px solid #DDD0B5;">${dates}</td></tr>` : ''}
          </table>
          <h3 style="color: #5F7050; margin-top:24px;">About their pets:</h3>
          <p style="background:#FBF5E8; padding:16px; border-radius:8px; border-left:3px solid #C16A4A;">${message.replace(/\n/g, '<br>')}</p>
          <hr style="border:0; border-top:1px solid #DDD0B5; margin:24px 0;">
          <p style="font-size:12px; color:#8A7C68;">Sent from niamhspetcare.co.uk contact form</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Resend error:', err)
    return NextResponse.json(
      { error: 'Failed to send message. Please try emailing directly.' },
      { status: 500 }
    )
  }
}
