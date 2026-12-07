import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateHooks } from '@/hooks/revalidate'

export const Partners: CollectionConfig = {
  slug: 'partners',
  orderable: true,
  admin: {
    group: 'Website',
    description: 'Vendor and distributor logos for the home page and the Partners page.',
    useAsTitle: 'name',
    defaultColumns: ['name', 'partnerCategory', 'featured'],
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: revalidateHooks,
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'partnerCategory',
      label: 'Category',
      type: 'relationship',
      relationTo: 'partner-categories',
      required: true,
      admin: { description: 'Add new categories under Website → Partner Categories.' },
    },
    { name: 'website', type: 'text' },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show in the home page logo scroller.' },
    },
  ],
}
