import type { GlobalConfig } from 'payload'

export const ContactPage: GlobalConfig = {
  slug: 'contact-page',
  label: 'Contact Page',
  admin: {
    group: 'Pages',
    description: 'Content for /contact.',
  },
  fields: [
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        { name: 'title', type: 'text', defaultValue: "Get in touch — Niamh's Pet Care" },
        { name: 'description', type: 'textarea', defaultValue: "Get in touch with Niamh to arrange dog walking, pet sitting or drop-in visits around Alton, Hampshire." },
      ],
    },
    { name: 'eyebrow', type: 'text', defaultValue: 'Get in touch' },
    { name: 'heading', type: 'text', defaultValue: 'Tell me about your animals.' },
    { name: 'lede', type: 'textarea', defaultValue: "The more you can tell me — species, names, quirks, dates — the better. I'll come back within a day with a plan and a price. There's a free meet & greet before any first booking." },
    { name: 'infoEmail', type: 'email', defaultValue: 'hello@niamhspetcare.co.uk' },
    { name: 'infoPhone', type: 'text', defaultValue: '07700 900 000' },
    { name: 'infoLocation', type: 'text', defaultValue: 'Alton, Hampshire' },
    { name: 'instagramHandle', type: 'text', defaultValue: '@niamhspetcare' },
    {
      name: 'meetGreetNote',
      type: 'textarea',
      label: 'Meet & greet note',
      defaultValue: 'Including Four Marks, Bentley, Selborne, Bentworth, Medstead, Holybourne, Chawton, Lower Froyle, Beech, Ropley and everywhere in between.',
    },
    {
      name: 'hours',
      type: 'array',
      label: 'Opening hours',
      fields: [
        { name: 'days', type: 'text' },
        { name: 'hours', type: 'text' },
      ],
    },
    { name: 'hoursNote', type: 'text', defaultValue: 'Overnight sitting covers 24 hours.' },
  ],
}
