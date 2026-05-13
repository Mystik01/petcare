import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
    description: 'Global settings for the entire website.',
  },
  fields: [
    {
      name: 'businessName',
      type: 'text',
      label: 'Business name',
      defaultValue: "Niamh's Pet Care",
    },
    {
      name: 'tagline',
      type: 'text',
      label: 'Tagline',
      defaultValue: 'Walking, sitting & visits in Alton, Hampshire',
    },
    {
      name: 'email',
      type: 'email',
      label: 'Contact email',
      defaultValue: 'hello@niamhspetcare.co.uk',
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone / WhatsApp',
      defaultValue: '07700 900 000',
    },
    {
      name: 'location',
      type: 'text',
      label: 'Location',
      defaultValue: 'Alton, Hampshire',
    },
    {
      name: 'radius',
      type: 'text',
      label: 'Service radius',
      defaultValue: '10 miles',
    },
    {
      name: 'instagramUrl',
      type: 'text',
      label: 'Instagram URL',
      defaultValue: 'https://instagram.com/niamhspetcare',
    },
    {
      name: 'instagramHandle',
      type: 'text',
      label: 'Instagram handle',
      defaultValue: '@niamhspetcare',
    },
  ],
}
