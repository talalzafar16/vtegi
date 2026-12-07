import { APIError, slugField, type CollectionConfig } from 'payload'

import { anyone, authenticated } from '@/access'
import { revalidateHooks } from '@/hooks/revalidate'

export const PartnerCategories: CollectionConfig = {
  slug: 'partner-categories',
  orderable: true,
  admin: {
    group: 'Website',
    description: 'Sections of the Partners page, in this order. Drag to reorder.',
    useAsTitle: 'title',
  },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  hooks: {
    ...revalidateHooks,
    beforeDelete: [
      async ({ id, req }) => {
        const { totalDocs } = await req.payload.count({
          collection: 'partners',
          where: { partnerCategory: { equals: id } },
          req,
        })
        if (totalDocs > 0) {
          throw new APIError(
            `${totalDocs} partner(s) still use this category. Move them to another category first.`,
            400,
            undefined,
            true,
          )
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'e.g. "Hardware vendors". Shown as the section heading.' },
    },
    slugField(),
  ],
}
