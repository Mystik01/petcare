import type { Metadata } from 'next'
import Link from 'next/link'
import { getGlobal } from '@/lib/getGlobal'
import { ContactForm } from '@/components/sections/ContactForm'
import { Eyebrow } from '@/components/ui/Eyebrow'

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://niamhspetcare.co.uk'
  let title = "Get in touch — Niamh's Pet Care"
  let description =
    'Get in touch with Niamh to arrange dog walking, pet sitting or drop-in visits around Alton, Hampshire.'

  try {
    const page = await getGlobal('contact-page')
    if (page?.seo?.title) title = page.seo.title
    if (page?.seo?.description) description = page.seo.description
  } catch {}

  return {
    title,
    description,
    openGraph: { title, description, type: 'website', url: `${siteUrl}/contact`, siteName: "Niamh's Pet Care" },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: `${siteUrl}/contact` },
  }
}

export default async function ContactPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let page: any = {}
  try {
    page = await getGlobal('contact-page')
  } catch {}

  const heading = page?.heading ?? 'Tell me about your animals.'
  const lede = page?.lede ?? "The more you can tell me — species, names, quirks, dates — the better. I'll come back within a day with a plan and a price. There's a free meet & greet before any first booking."
  const email = page?.infoEmail ?? 'hello@niamhspetcare.co.uk'
  const phone = page?.infoPhone ?? '07700 900 000'
  const instagramHandle = page?.instagramHandle ?? '@niamhspetcare'
  const areaNote = page?.meetGreetNote ?? 'Including Four Marks, Bentley, Selborne, Bentworth, Medstead, Holybourne, Chawton, Lower Froyle, Beech, Ropley and everywhere in between.'
  const hours = page?.hours?.length
    ? page.hours
    : [
        { days: 'Mon – Fri', hours: '7am – 7pm' },
        { days: 'Saturday', hours: '8am – 5pm' },
        { days: 'Sunday', hours: '9am – 4pm' },
      ]
  const hoursNote = page?.hoursNote ?? 'Overnight sitting covers 24 hours.'

  return (
    <>
      {/* Page intro */}
      <section style={{ padding: 'clamp(60px, 8vw, 110px) 0 clamp(40px, 5vw, 60px)', textAlign: 'center' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <Eyebrow centered>Get in touch</Eyebrow>
          <h1>
            Tell me about<br />
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta-dark)' }}>your animals.</em>
          </h1>
          <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', color: 'var(--ink-muted)', maxWidth: '56ch', margin: '24px auto 0', lineHeight: 1.6 }}>
            {lede}
          </p>
        </div>
      </section>

      {/* Contact body */}
      <section style={{ padding: 'clamp(40px, 6vw, 80px) 0 clamp(80px, 10vw, 140px)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <div className="contact-grid">

            {/* Form */}
            <ContactForm />

            {/* Info sidebar */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Direct contact */}
              <div style={{ background: 'var(--paper)', border: '1px solid var(--rule)', borderRadius: 'var(--radius)', padding: 28 }}>
                <Eyebrow>Direct</Eyebrow>
                <h3 style={{ margin: '8px 0 18px' }}>Or just say hi.</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
                  {[
                    { label: 'Email', value: email, href: `mailto:${email}` },
                    { label: 'Text / WhatsApp', value: phone, href: `tel:${phone.replace(/\s/g, '')}` },
                    { label: 'Instagram', value: instagramHandle, href: '#' },
                  ].map((item) => (
                    <li
                      key={item.label}
                      style={{ padding: '12px 0', borderBottom: '1px dashed var(--rule)', display: 'flex', flexDirection: 'column', gap: 2 }}
                    >
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
                        {item.label}
                      </span>
                      <Link href={item.href} style={{ textDecoration: 'none', color: 'var(--ink)', fontSize: '1.02rem', transition: 'color 0.15s ease' }}>
                        {item.value}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hours */}
              <div style={{ background: 'var(--cream)', border: '1px solid var(--rule)', borderRadius: 'var(--radius)', padding: 28 }}>
                <Eyebrow>Hours</Eyebrow>
                <h3 style={{ margin: '8px 0 18px' }}>When I&rsquo;m around.</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
                  {hours.map((row: { days: string; hours: string }, i: number) => (
                    <li
                      key={i}
                      style={{ padding: '12px 0', borderBottom: '1px dashed var(--rule)', display: 'flex', justifyContent: 'space-between', fontSize: '0.98rem' }}
                    >
                      <span>{row.days}</span>
                      <span>{row.hours}</span>
                    </li>
                  ))}
                  <li style={{ paddingTop: 12, fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.06em', color: 'var(--ink-muted)' }}>
                    {hoursNote}
                  </li>
                </ul>
              </div>

              {/* Service area */}
              <div style={{ background: 'var(--ink)', color: 'var(--paper)', borderRadius: 'var(--radius)', padding: 28 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--terracotta-soft)', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.6em' }}>
                  <span style={{ width: 28, height: 1, background: 'var(--terracotta-soft)', display: 'inline-block' }} />
                  Service area
                </span>
                <h3 style={{ color: 'var(--paper)', margin: '8px 0 18px' }}>Alton + 10 miles.</h3>
                <p style={{ color: 'rgba(251,245,232,0.75)', margin: '0 0 16px', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {areaNote}
                </p>
                <p style={{ fontFamily: 'var(--font-hand)', fontWeight: 500, color: 'var(--terracotta-soft)', fontSize: '1.5rem', margin: 0, display: 'block' }}>
                  — see you soon
                </p>
              </div>

            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
