import type { GlobalConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: {
    group: 'Pages',
    description: 'Content for the home page (/).',
  },
  fields: [
    // SEO
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', defaultValue: "Niamh's Pet Care — Walking, sitting & visits in Alton, Hampshire" },
        { name: 'description', type: 'textarea', defaultValue: 'Personal, attentive pet care from Niamh — dog walking, overnight pet sitting and drop-in visits within 10 miles of Alton, Hampshire.' },
      ],
    },
    // Hero
    {
      name: 'hero',
      type: 'group',
      label: 'Hero section',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Alton, Hampshire · 10 mile radius' },
        {
          name: 'headline',
          type: 'richText',
          editor: lexicalEditor({ features: ({ defaultFeatures }) => defaultFeatures }),
        },
        { name: 'lede', type: 'textarea', defaultValue: "Hi, I'm Niamh. I look after dogs, cats, guinea pigs, parrots, horses — pretty much anything with fur, feathers or a curious little face. Walks, drop-in visits and overnight stays, all within ten miles of Alton." },
        { name: 'ctaPrimaryText', type: 'text', defaultValue: 'Get in touch' },
        { name: 'ctaGhostText', type: 'text', defaultValue: 'See services & pricing' },
        { name: 'stat1Number', type: 'text', defaultValue: '7+' },
        { name: 'stat1Label', type: 'text', defaultValue: 'pets currently on my rounds' },
        { name: 'stat2Number', type: 'text', defaultValue: 'All' },
        { name: 'stat2Label', type: 'text', defaultValue: 'species welcome (yes, even reptiles)' },
        { name: 'stat3Number', type: 'text', defaultValue: '10mi' },
        { name: 'stat3Label', type: 'text', defaultValue: 'around Alton Hampshire' },
        {
          name: 'heroImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Hero photo (portrait of Niamh with a dog)',
        },
        { name: 'stampText', type: 'text', defaultValue: 'ALTON, HAMPSHIRE · PET CARE ·' },
        { name: 'stampCore', type: 'text', defaultValue: 'Free meet & greet' },
      ],
    },
    // Services preview
    {
      name: 'servicesSection',
      type: 'group',
      label: 'Services preview',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'What I do' },
        { name: 'heading', type: 'text', defaultValue: 'Three ways I can help.' },
        { name: 'intro', type: 'textarea', defaultValue: "From a quick lunchtime walk to a long weekend away, here's how it usually goes. Full pricing on the services page." },
        {
          name: 'services',
          type: 'array',
          minRows: 1,
          maxRows: 3,
          label: 'Service cards',
          fields: [
            { name: 'number', type: 'text', defaultValue: '01' },
            { name: 'name', type: 'text', defaultValue: 'Dog Walking' },
            { name: 'tag', type: 'text', label: 'Badge tag (e.g. "overnight")' },
            { name: 'description', type: 'textarea' },
            { name: 'priceFrom', type: 'text', defaultValue: '£14' },
            { name: 'priceUnit', type: 'text', defaultValue: '/ 30 min' },
            { name: 'ctaText', type: 'text', defaultValue: 'Walking details' },
            { name: 'ctaHref', type: 'text', defaultValue: '/services#walking' },
          ],
        },
      ],
    },
    // About
    {
      name: 'aboutSection',
      type: 'group',
      label: 'About me section',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'About me' },
        { name: 'heading', type: 'text', defaultValue: "Hi, I'm Niamh." },
        {
          name: 'lede',
          type: 'textarea',
          defaultValue: "I've had animals in and out of my life for as long as I can remember. Right now my regulars include two dogs, two cats, two guinea pigs and a very opinionated parrot — and yes, they're all somehow friends.",
        },
        {
          name: 'body',
          type: 'richText',
          editor: lexicalEditor({ features: ({ defaultFeatures }) => defaultFeatures }),
        },
        { name: 'signature', type: 'text', defaultValue: '— Niamh' },
        { name: 'ctaText', type: 'text', defaultValue: 'Say hello' },
        { name: 'mainImage', type: 'upload', relationTo: 'media', label: 'Main portrait photo' },
        { name: 'smallImage', type: 'upload', relationTo: 'media', label: 'Small candid photo (overlaid)' },
      ],
    },
    // Critters
    {
      name: 'critters',
      type: 'group',
      label: 'Pets I\'ve cared for',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Anyone welcome' },
        { name: 'heading', type: 'text', defaultValue: "Pets I've looked after." },
        { name: 'intro', type: 'textarea', defaultValue: "A non-exhaustive list. If yours isn't here, please ask — chances are I'll be delighted." },
        {
          name: 'items',
          type: 'array',
          label: 'Critter list items',
          fields: [
            { name: 'name', type: 'text' },
            { name: 'note', type: 'text' },
          ],
        },
      ],
    },
    // Why me
    {
      name: 'whySection',
      type: 'group',
      label: 'Why me section',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Why me' },
        { name: 'heading', type: 'text', defaultValue: 'What you can expect.' },
        { name: 'intro', type: 'textarea', defaultValue: "Three small things that, honestly, make all the difference when you're trusting someone with the family." },
        {
          name: 'cards',
          type: 'array',
          maxRows: 3,
          label: 'Why me cards',
          fields: [
            { name: 'number', type: 'text', defaultValue: '01.' },
            { name: 'heading', type: 'text' },
            { name: 'body', type: 'textarea' },
          ],
        },
      ],
    },
    // Area
    {
      name: 'areaSection',
      type: 'group',
      label: 'Service area section',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Where I cover' },
        { name: 'heading', type: 'text', defaultValue: 'Alton and ten miles around.' },
        { name: 'lede', type: 'textarea', defaultValue: "That includes (but isn't limited to) Four Marks, Bentley, Selborne, Bentworth, Medstead, Holybourne, Chawton, Lower Froyle, Beech, Ropley and the lanes in between." },
        { name: 'muted', type: 'textarea', defaultValue: "Not sure if you're in range? Drop your postcode in the contact form and I'll let you know." },
      ],
    },
    // CTA band
    {
      name: 'ctaBand',
      type: 'group',
      label: 'CTA band',
      fields: [
        { name: 'heading', type: 'text', defaultValue: 'Got an animal that needs looking after?' },
        { name: 'lede', type: 'textarea', defaultValue: "Tell me a bit about them — species, name, quirks — and I'll come back within a day with a plan and a price." },
        { name: 'ctaText', type: 'text', defaultValue: 'Send me a message' },
      ],
    },
  ],
}
