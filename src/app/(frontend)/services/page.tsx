import type { Metadata } from 'next'
import Link from 'next/link'
import { getGlobal } from '@/lib/getGlobal'
import { ServiceDetail } from '@/components/sections/ServiceDetail'
import { FaqAccordion } from '@/components/sections/FaqAccordion'
import { CtaBand } from '@/components/sections/CtaBand'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

// ─── Fallback data ────────────────────────────────────────────────────────────
const DEFAULT_WALKING = {
  badge: '01 — Dog Walking',
  heading: "A proper walk, on your dog's terms.",
  lede: "Most of my dogs get a 30 or 60 minute walk through the lanes and footpaths around Alton. Solo unless they specifically love company — and even then, never more than three at a time.",
  includes: [
    { item: 'Fresh water and a wipe-down after muddy days.' },
    { item: 'Photo update mid-walk so you know how it\'s going.' },
    { item: 'Lead, harness, treats — I use yours so nothing\'s new.' },
    { item: 'Off-lead if recall is solid and you\'re happy with it.' },
    { item: 'Group walks available with dogs who already know each other.' },
  ],
  prices: [
    { label: '30 minute walk', sublabel: 'solo, in your local area', price: '£14' },
    { label: '60 minute walk', sublabel: 'solo, longer route', price: '£22' },
    { label: 'Group walk (per dog)', sublabel: 'same household or familiar pals', price: '£11/dog' },
    { label: 'Puppy / senior visit', sublabel: '20 min, lower impact', price: '£12' },
  ],
  ctaText: 'Book a walk',
}

const DEFAULT_SITTING = {
  badge: '02 — Pet Sitting',
  heading: 'Their bed, their sofa, their routine.',
  lede: "For trips longer than a day, I stay in your home. That means your pets sleep in their own bed, eat at their usual times and have a human in the house overnight — not stressed out in a boarding kennel.",
  includes: [
    { item: 'Sleep over every night — not just popping in.' },
    { item: 'Walks & feeds on their usual schedule.' },
    { item: 'Plant watering, post brought in, bins put out.' },
    { item: 'Daily update with photos so you can switch off properly.' },
    { item: 'House left clean — you come home to fresh sheets and an empty bin.' },
  ],
  prices: [
    { label: 'Per night (single pet)', sublabel: 'I stay in your home', price: '£48' },
    { label: 'Per night (multi-pet)', sublabel: 'any combination, same home', price: '£58' },
    { label: 'Long stay (5+ nights)', sublabel: '10% off the nightly rate', price: '−10%' },
    { label: 'Bank holidays / Christmas', sublabel: 'Dec 24–26, Easter weekend', price: '+£10/night' },
  ],
  ctaText: 'Enquire about dates',
}

const DEFAULT_VISITS = {
  badge: '03 — Pet Visits',
  heading: 'A drop-in for when life happens.',
  lede: "Sometimes you just need someone to pop in — feed the cat, top up the rabbit's hay, give the parrot a chat. Visits are anything under a day, scheduled to suit your routine.",
  includes: [
    { item: 'Feeding & fresh water for any species.' },
    { item: 'Litter trays, cage cleaning, bedding refreshed.' },
    { item: 'Medication given on time, every time.' },
    { item: 'Play & affection so they\'re not lonely.' },
    { item: 'Quick photo after every visit.' },
  ],
  prices: [
    { label: '20 minute visit', sublabel: 'feed, water, quick fuss', price: '£11' },
    { label: '45 minute visit', sublabel: 'feed + play + cage clean', price: '£18' },
    { label: 'Twice-a-day cat care', sublabel: 'morning & evening visits, per day', price: '£20/day' },
    { label: 'Horse / yard visit', sublabel: 'turnout, muck out, top up', price: '£25' },
  ],
  ctaText: 'Schedule a visit',
}

const DEFAULT_ADDONS = [
  { name: 'Bath & brush', description: 'after a muddy walk', price: '£5' },
  { name: 'Medication / supplements', description: 'any service', price: '£0' },
  { name: 'Vet trip', description: 'collection & return', price: '£8' },
  { name: 'Plant watering', description: 'during sitting stays', price: '£0' },
  { name: 'Extra dog on a walk', description: 'familiar pals only', price: '£10' },
  { name: 'Meet & greet', description: 'before first booking', price: 'Free' },
]

const DEFAULT_FAQS = [
  { question: 'Are you insured?', answer: "Yes — fully insured for pet care, including dog walking and overnight sitting. I'll happily share the certificate before the first booking." },
  { question: "What if my pet doesn't take to you?", answer: "That's exactly what the meet & greet is for. If they're uncomfortable, I'd rather we find that out before you've paid for anything. No hard feelings." },
  { question: 'Do you really look after horses?', answer: "I do. I spent a couple of years looking after a pair for a family nearby — turnout, mucking, water, the lot. Riding isn't part of the service, but everything else on the ground, yes." },
  { question: 'What about reactive or anxious dogs?', answer: "I'm happy to take on reactive or anxious dogs, with the right plan. We'd talk through triggers at the meet & greet, walk a quiet route, and build trust over a few short sessions before anything longer." },
  { question: 'How far in advance do I need to book?', answer: "For walks, a couple of days is usually fine. For overnight sitting at Christmas, Easter or peak summer — please ask as early as you can. Those slots go quickly." },
  { question: 'How do you take payment?', answer: "Bank transfer, weekly for regulars and at the end of any longer stay. Cash works too. No deposits for one-off walks; a small one for holiday sittings." },
  { question: 'Can I cancel?', answer: "Yes — up to 24 hours before a walk or visit, no charge. For overnight stays, I ask for a week's notice on a full booking so I can fill the slot." },
]

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://niamhspetcare.co.uk'
  let title = "Services & Pricing — Niamh's Pet Care"
  let description =
    'Dog walking, overnight pet sitting and drop-in pet visits — straightforward pricing, around Alton, Hampshire.'

  try {
    const page = await getGlobal('services-page')
    if (page?.seo?.title) title = page.seo.title
    if (page?.seo?.description) description = page.seo.description
  } catch {}

  return {
    title,
    description,
    openGraph: { title, description, type: 'website', url: `${siteUrl}/services`, siteName: "Niamh's Pet Care" },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: `${siteUrl}/services` },
  }
}

export default async function ServicesPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let page: any = {}
  try {
    page = await getGlobal('services-page')
  } catch {}

  const intro = page?.intro ?? {}
  const walking = page?.walkingSection ?? DEFAULT_WALKING
  const sitting = page?.sittingSection ?? DEFAULT_SITTING
  const visits = page?.visitsSection ?? DEFAULT_VISITS
  const addons = page?.addons?.length ? page.addons : DEFAULT_ADDONS
  const faqs = (page?.faqs?.length ? page.faqs : DEFAULT_FAQS).map(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (f: any) => ({
      question: f.question,
      // answer may be a Lexical JSON object or a plain string
      answer: typeof f.answer === 'string' ? f.answer : (f.answer?.root?.children?.[0]?.children?.[0]?.text ?? f.answer ?? ''),
    })
  )
  const ctaBand = page?.ctaBand ?? {}

  return (
    <>
      {/* Page intro */}
      <section style={{ padding: 'clamp(60px, 8vw, 110px) 0 clamp(40px, 5vw, 60px)', textAlign: 'center' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <Eyebrow centered>{intro.eyebrow ?? 'Services & Pricing'}</Eyebrow>
          <h1>
            {intro.heading
              ? intro.heading.split('. ').map((part: string, i: number, arr: string[]) => (
                  <span key={i}>
                    {i > 0 ? <><br /><em style={{ fontStyle: 'italic', color: 'var(--terracotta-dark)' }}>{part}{i < arr.length - 1 ? '.' : ''}</em></> : part + '.'}
                  </span>
                ))
              : <>Straightforward care.<br /><em style={{ fontStyle: 'italic', color: 'var(--terracotta-dark)' }}>Straightforward prices.</em></>
            }
          </h1>
          <p style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.25rem)', color: 'var(--ink-muted)', maxWidth: '56ch', margin: '24px auto 36px', lineHeight: 1.6 }}>
            {intro.lede ?? "Three core services, no funny add-ons hidden in the small print. Every booking starts with a free meet & greet, so I can learn your pet's routine and they can decide whether they like the look of me."}
          </p>
          {/* Quick jump */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 8, background: 'var(--paper)', padding: 8, borderRadius: 999, border: '1px solid var(--rule)' }}>
            {['Walking', 'Pet sitting', 'Pet visits', 'Add-ons', 'FAQ'].map((label) => (
              <Link
                key={label}
                href={`#${label.toLowerCase().replace(' ', '-')}`}
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '10px 16px', borderRadius: 999, textDecoration: 'none', color: 'var(--ink)', transition: 'background 0.15s ease, color 0.15s ease' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ height: 1, background: 'var(--rule)', border: 0, margin: 0, maxWidth: 1180, marginLeft: 'auto', marginRight: 'auto' }} />

      {/* Walking */}
      <div id="walking">
        <ServiceDetail
          badge={walking.badge ?? DEFAULT_WALKING.badge}
          heading={walking.heading ?? DEFAULT_WALKING.heading}
          lede={walking.lede ?? DEFAULT_WALKING.lede}
          includes={walking.includes?.length ? walking.includes : DEFAULT_WALKING.includes}
          prices={walking.prices?.length ? walking.prices : DEFAULT_WALKING.prices}
          ctaText={walking.ctaText ?? DEFAULT_WALKING.ctaText}
        />
      </div>

      <hr style={{ height: 1, background: 'var(--rule)', border: 0, margin: 0, maxWidth: 1180, marginLeft: 'auto', marginRight: 'auto' }} />

      {/* Sitting — reversed layout, feature card */}
      <div id="pet-sitting">
        <ServiceDetail
          badge={sitting.badge ?? DEFAULT_SITTING.badge}
          heading={sitting.heading ?? DEFAULT_SITTING.heading}
          lede={sitting.lede ?? DEFAULT_SITTING.lede}
          includes={sitting.includes?.length ? sitting.includes : DEFAULT_SITTING.includes}
          prices={sitting.prices?.length ? sitting.prices : DEFAULT_SITTING.prices}
          ctaText={sitting.ctaText ?? DEFAULT_SITTING.ctaText}
          isFeature
          reversed
        />
      </div>

      <hr style={{ height: 1, background: 'var(--rule)', border: 0, margin: 0, maxWidth: 1180, marginLeft: 'auto', marginRight: 'auto' }} />

      {/* Visits */}
      <div id="pet-visits">
        <ServiceDetail
          badge={visits.badge ?? DEFAULT_VISITS.badge}
          heading={visits.heading ?? DEFAULT_VISITS.heading}
          lede={visits.lede ?? DEFAULT_VISITS.lede}
          includes={visits.includes?.length ? visits.includes : DEFAULT_VISITS.includes}
          prices={visits.prices?.length ? visits.prices : DEFAULT_VISITS.prices}
          ctaText={visits.ctaText ?? DEFAULT_VISITS.ctaText}
        />
      </div>

      {/* Add-ons */}
      <section id="add-ons" style={{ background: 'var(--paper)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', padding: 'clamp(60px, 9vw, 120px) 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <div className="section-head" style={{ marginBottom: 60 }}>
            <div>
              <Eyebrow>Add-ons</Eyebrow>
              <h2 style={{ margin: 0 }}>Little extras, if useful.</h2>
            </div>
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              Bolt onto any booking. If you need something that&rsquo;s not here, just ask — chances are I can do it.
            </p>
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid var(--rule)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--cream)' }}
            className="addon-grid"
          >
            {addons.map((addon: { name: string; description?: string; price: string }, i: number) => (
              <RevealWrapper key={i} delay={i * 0.05}>
                <div
                  style={{
                    padding: 28,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    borderRight: (i + 1) % 3 !== 0 ? '1px solid var(--rule)' : 'none',
                    borderBottom: i < addons.length - 3 ? '1px solid var(--rule)' : 'none',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--terracotta-dark)', lineHeight: 1 }}>
                    {addon.price}
                  </div>
                  <div style={{ fontSize: '0.95rem', color: 'var(--ink)' }}>
                    <strong>{addon.name}</strong>
                    {addon.description && <> — {addon.description}</>}
                  </div>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: 'var(--cream)', padding: 'clamp(60px, 9vw, 120px) 0' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
          <div className="section-head" style={{ marginBottom: 60 }}>
            <div>
              <Eyebrow>How it works</Eyebrow>
              <h2 style={{ margin: 0 }}>From hello to handover.</h2>
            </div>
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              The first booking takes a touch longer; everything after is quick messages.
            </p>
          </div>
          <ol
            style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}
            className="process-steps"
          >
            {[
              { num: '01', heading: 'Say hello', body: 'Drop me a message with the basics — pet, dates, what you need.' },
              { num: '02', heading: 'Meet & greet', body: 'I come to your home for 20 minutes. Free, no obligation.' },
              { num: '03', heading: 'Book it in', body: 'Confirm dates, share a key or door code, sign a short care sheet.' },
              { num: '04', heading: 'Updates throughout', body: 'Photos & messages so you can relax wherever you are.' },
            ].map((step, i) => (
              <RevealWrapper key={i} delay={i * 0.1}>
                <li
                  style={{
                    padding: '28px 24px 28px 0',
                    borderTop: '2px solid var(--terracotta)',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: -7,
                      top: -8,
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      background: 'var(--terracotta)',
                    }}
                  />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.14em', color: 'var(--terracotta-dark)', marginBottom: 8 }}>
                    {step.num}
                  </div>
                  <h3 style={{ marginBottom: 8 }}>{step.heading}</h3>
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.95rem', margin: 0 }}>{step.body}</p>
                </li>
              </RevealWrapper>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ background: 'var(--paper)', borderTop: '1px solid var(--rule)', padding: 'clamp(60px, 9vw, 120px) 0' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', padding: '0 28px' }}>
          <Eyebrow centered>FAQ</Eyebrow>
          <h2 style={{ textAlign: 'center', marginBottom: 50 }}>Things people usually ask.</h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBand
        heading={ctaBand.heading ?? 'Ready to introduce me to them?'}
        lede={ctaBand.lede ?? "Send a quick message and I'll be in touch within a day to set up a free meet & greet."}
        ctaText={ctaBand.ctaText ?? 'Send a message'}
      />
    </>
  )
}
