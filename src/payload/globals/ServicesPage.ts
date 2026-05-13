import type { GlobalConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const ServicesPage: GlobalConfig = {
  slug: 'services-page',
  label: 'Services Page',
  admin: {
    group: 'Pages',
    description: 'Content for /services.',
  },
  fields: [
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', defaultValue: "Services & Pricing — Niamh's Pet Care" },
        { name: 'description', type: 'textarea', defaultValue: "Dog walking, overnight pet sitting and drop-in pet visits — straightforward pricing, around Alton, Hampshire." },
      ],
    },
    {
      name: 'intro',
      type: 'group',
      label: 'Page intro',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Services & Pricing' },
        { name: 'heading', type: 'text', defaultValue: 'Straightforward care. Straightforward prices.' },
        { name: 'lede', type: 'textarea', defaultValue: "Three core services, no funny add-ons hidden in the small print. Every booking starts with a free meet & greet, so I can learn your pet's routine and they can decide whether they like the look of me." },
      ],
    },
    {
      name: 'walkingSection',
      type: 'group',
      label: 'Dog walking section',
      fields: [
        { name: 'badge', type: 'text', defaultValue: '01 — Dog Walking' },
        { name: 'heading', type: 'text', defaultValue: "A proper walk, on your dog's terms." },
        { name: 'lede', type: 'textarea', defaultValue: "Most of my dogs get a 30 or 60 minute walk through the lanes and footpaths around Alton. Solo unless they specifically love company — and even then, never more than three at a time." },
        {
          name: 'includes',
          type: 'array',
          label: 'What\'s included',
          fields: [{ name: 'item', type: 'text' }],
        },
        {
          name: 'prices',
          type: 'array',
          label: 'Price rows',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'sublabel', type: 'text' },
            { name: 'price', type: 'text' },
          ],
        },
        { name: 'ctaText', type: 'text', defaultValue: 'Book a walk' },
      ],
    },
    {
      name: 'sittingSection',
      type: 'group',
      label: 'Pet sitting section',
      fields: [
        { name: 'badge', type: 'text', defaultValue: '02 — Pet Sitting' },
        { name: 'heading', type: 'text', defaultValue: 'Their bed, their sofa, their routine.' },
        { name: 'lede', type: 'textarea', defaultValue: "For trips longer than a day, I stay in your home. That means your pets sleep in their own bed, eat at their usual times and have a human in the house overnight — not stressed out in a boarding kennel." },
        {
          name: 'includes',
          type: 'array',
          label: 'What\'s included',
          fields: [{ name: 'item', type: 'text' }],
        },
        {
          name: 'prices',
          type: 'array',
          label: 'Price rows',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'sublabel', type: 'text' },
            { name: 'price', type: 'text' },
          ],
        },
        { name: 'ctaText', type: 'text', defaultValue: 'Enquire about dates' },
      ],
    },
    {
      name: 'visitsSection',
      type: 'group',
      label: 'Pet visits section',
      fields: [
        { name: 'badge', type: 'text', defaultValue: '03 — Pet Visits' },
        { name: 'heading', type: 'text', defaultValue: 'A drop-in for when life happens.' },
        { name: 'lede', type: 'textarea', defaultValue: "Sometimes you just need someone to pop in — feed the cat, top up the rabbit's hay, give the parrot a chat. Visits are anything under a day, scheduled to suit your routine." },
        {
          name: 'includes',
          type: 'array',
          label: 'What\'s included',
          fields: [{ name: 'item', type: 'text' }],
        },
        {
          name: 'prices',
          type: 'array',
          label: 'Price rows',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'sublabel', type: 'text' },
            { name: 'price', type: 'text' },
          ],
        },
        { name: 'ctaText', type: 'text', defaultValue: 'Schedule a visit' },
      ],
    },
    {
      name: 'addons',
      type: 'array',
      label: 'Add-ons',
      fields: [
        { name: 'name', type: 'text' },
        { name: 'description', type: 'text' },
        { name: 'price', type: 'text' },
      ],
    },
    {
      name: 'faqs',
      type: 'array',
      label: 'FAQ items',
      fields: [
        { name: 'question', type: 'text' },
        {
          name: 'answer',
          type: 'richText',
          editor: lexicalEditor({ features: ({ defaultFeatures }) => defaultFeatures }),
        },
      ],
    },
    {
      name: 'ctaBand',
      type: 'group',
      label: 'CTA band',
      fields: [
        { name: 'heading', type: 'text', defaultValue: 'Ready to introduce me to them?' },
        { name: 'lede', type: 'textarea', defaultValue: "Send a quick message and I'll be in touch within a day to set up a free meet & greet." },
        { name: 'ctaText', type: 'text', defaultValue: 'Send a message' },
      ],
    },
  ],
}
