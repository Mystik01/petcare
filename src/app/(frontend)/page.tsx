import type { Metadata } from 'next'
import { getGlobal } from '@/lib/getGlobal'
import { Hero } from '@/components/sections/Hero'
import { ServicesPreview } from '@/components/sections/ServicesPreview'
import { AboutSection } from '@/components/sections/AboutSection'
import { Critters } from '@/components/sections/Critters'
import { WhyMe } from '@/components/sections/WhyMe'
import { ServiceArea } from '@/components/sections/ServiceArea'
import { CtaBand } from '@/components/sections/CtaBand'

// ─── Fallback content (used when Payload globals haven't been edited yet) ────
const DEFAULT_SERVICES = [
  {
    number: '01',
    name: 'Dog Walking',
    tag: null,
    description:
      "30 or 60 minute walks, solo or in tiny groups (max 3, only if they get along). I'll send a photo or two so you can see them having a proper sniff about.",
    priceFrom: '£14',
    priceUnit: '/ 30 min',
    ctaText: 'Walking details',
    ctaHref: '/services#walking',
  },
  {
    number: '02',
    name: 'Pet Sitting',
    tag: 'overnight',
    description:
      "Going away? I'll stay in your home so your pets keep their routine, their sofa and their humans (well — one of them). Includes walks, feeds, plant watering, post in.",
    priceFrom: '£48',
    priceUnit: '/ night',
    ctaText: 'Sitting details',
    ctaHref: '/services#sitting',
  },
  {
    number: '03',
    name: 'Pet Visits',
    tag: null,
    description:
      "A drop-in for feeding, fresh water, litter, a cuddle — anything under a day. Brilliant for cats, small animals or dogs who've had enough alone time.",
    priceFrom: '£11',
    priceUnit: '/ visit',
    ctaText: 'Visit details',
    ctaHref: '/services#visits',
  },
]

const DEFAULT_CRITTERS = [
  { name: 'Dogs', note: 'all sizes & temperaments' },
  { name: 'Cats', note: 'indoor, outdoor, grumpy' },
  { name: 'Horses', note: 'yard work, turn-out, mucking' },
  { name: 'Parrots', note: 'and other chatty birds' },
  { name: 'Guinea Pigs', note: 'also rabbits, hamsters' },
  { name: 'Tortoises', note: '& calm reptiles' },
  { name: 'Chickens', note: 'collected the eggs too' },
  { name: 'Yours?', note: 'just ask' },
]

const DEFAULT_WHY_CARDS = [
  {
    number: '01.',
    heading: 'Actual updates.',
    body: "A photo or short message after every walk or visit. You'll know they've eaten, pooed and have all their feet.",
  },
  {
    number: '02.',
    heading: 'Same person, every time.',
    body: "It's just me. No rota, no agency, no different face every week. Your pet builds a routine with one human.",
  },
  {
    number: '03.',
    heading: 'A proper meet first.',
    body: "Before anything books in, we'll do a free meet & greet. If your pet doesn't take to me, that's fine — no hard feelings.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://niamhspetcare.co.uk'
  let title = "Niamh's Pet Care — Walking, sitting & visits in Alton, Hampshire"
  let description =
    'Personal, attentive pet care from Niamh — dog walking, overnight pet sitting and drop-in visits within 10 miles of Alton, Hampshire.'

  try {
    const page = await getGlobal('home-page')
    if (page?.seo?.title) title = page.seo.title
    if (page?.seo?.description) description = page.seo.description
  } catch {}

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: siteUrl,
      siteName: "Niamh's Pet Care",
    },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: siteUrl },
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: "Niamh's Pet Care",
  description:
    'Personal pet care — dog walking, overnight sitting and drop-in visits within 10 miles of Alton, Hampshire.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://niamhspetcare.co.uk',
  telephone: '07700 900 000',
  email: 'hello@niamhspetcare.co.uk',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Alton',
    addressRegion: 'Hampshire',
    addressCountry: 'GB',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 51.1497,
    longitude: -1.0803,
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 51.1497,
      longitude: -1.0803,
    },
    geoRadius: '16000',
  },
  priceRange: '££',
}

export default async function HomePage() {
  // Fetch Payload globals, fall through to defaults on any error
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let page: any = {}
  try {
    page = await getGlobal('home-page')
  } catch {}

  const hero = page?.hero ?? {}
  const servicesSection = page?.servicesSection ?? {}
  const aboutSection = page?.aboutSection ?? {}
  const critters = page?.critters ?? {}
  const whySection = page?.whySection ?? {}
  const areaSection = page?.areaSection ?? {}
  const ctaBand = page?.ctaBand ?? {}

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero
        eyebrow={hero.eyebrow ?? 'Alton, Hampshire · 10 mile radius'}
        lede={
          hero.lede ??
          "Hi, I'm Niamh. I look after dogs, cats, guinea pigs, parrots, horses — pretty much anything with fur, feathers or a curious little face. Walks, drop-in visits and overnight stays, all within ten miles of Alton."
        }
        ctaPrimaryText={hero.ctaPrimaryText ?? 'Get in touch'}
        ctaGhostText={hero.ctaGhostText ?? 'See services & pricing'}
        stats={[
          {
            number: hero.stat1Number ?? '7+',
            label: hero.stat1Label ?? 'pets currently on my rounds',
          },
          {
            number: hero.stat2Number ?? 'All',
            label: hero.stat2Label ?? 'species welcome (yes, even reptiles)',
          },
          {
            number: hero.stat3Number ?? '10mi',
            label: hero.stat3Label ?? 'around Alton Hampshire',
          },
        ]}
        heroImage={hero.heroImage ?? null}
        stampText={hero.stampText ?? 'ALTON, HAMPSHIRE · PET CARE ·'}
        stampCore={hero.stampCore ?? 'Free meet & greet'}
      />

      <ServicesPreview
        eyebrow={servicesSection.eyebrow ?? 'What I do'}
        heading={servicesSection.heading ?? 'Three ways I can help.'}
        intro={
          servicesSection.intro ??
          "From a quick lunchtime walk to a long weekend away, here's how it usually goes. Full pricing on the services page."
        }
        services={
          servicesSection.services?.length ? servicesSection.services : DEFAULT_SERVICES
        }
      />

      <AboutSection
        eyebrow={aboutSection.eyebrow ?? 'About me'}
        heading={aboutSection.heading ?? "Hi, I'm Niamh."}
        lede={
          aboutSection.lede ??
          "I've had animals in and out of my life for as long as I can remember. Right now my regulars include two dogs, two cats, two guinea pigs and a very opinionated parrot — and yes, they're all somehow friends."
        }
        signature={aboutSection.signature ?? '— Niamh'}
        ctaText={aboutSection.ctaText ?? 'Say hello'}
        mainImage={aboutSection.mainImage ?? null}
        smallImage={aboutSection.smallImage ?? null}
      />

      <Critters
        eyebrow={critters.eyebrow ?? 'Anyone welcome'}
        heading={critters.heading ?? "Pets I've looked after."}
        intro={
          critters.intro ??
          "A non-exhaustive list. If yours isn't here, please ask — chances are I'll be delighted."
        }
        items={critters.items?.length ? critters.items : DEFAULT_CRITTERS}
      />

      <WhyMe
        eyebrow={whySection.eyebrow ?? 'Why me'}
        heading={whySection.heading ?? 'What you can expect.'}
        intro={
          whySection.intro ??
          "Three small things that, honestly, make all the difference when you're trusting someone with the family."
        }
        cards={whySection.cards?.length ? whySection.cards : DEFAULT_WHY_CARDS}
      />

      <ServiceArea
        eyebrow={areaSection.eyebrow ?? 'Where I cover'}
        heading={areaSection.heading ?? 'Alton and ten miles around.'}
        lede={
          areaSection.lede ??
          "That includes (but isn't limited to) Four Marks, Bentley, Selborne, Bentworth, Medstead, Holybourne, Chawton, Lower Froyle, Beech, Ropley and the lanes in between."
        }
        muted={
          areaSection.muted ??
          "Not sure if you're in range? Drop your postcode in the contact form and I'll let you know."
        }
      />

      <CtaBand
        heading={ctaBand.heading ?? 'Got an animal that needs looking after?'}
        lede={
          ctaBand.lede ??
          "Tell me a bit about them — species, name, quirks — and I'll come back within a day with a plan and a price."
        }
        ctaText={ctaBand.ctaText ?? 'Send me a message'}
      />
    </>
  )
}
