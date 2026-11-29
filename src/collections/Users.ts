import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf } from '@/access'
import { emailButton, emailLayout, emailText } from '@/lib/email'
import { SITE_URL } from '@/lib/site'

// A fixed address, never the request's own host: a forged host would send the reset token elsewhere.
const adminUrl = process.env.NODE_ENV === 'production' ? SITE_URL : 'http://localhost:3000'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    group: 'Admin',
    description: 'People who can sign in to this admin.',
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role'],
  },
  auth: {
    forgotPassword: {
      generateEmailSubject: () => 'Reset your VTEGI admin password',
      generateEmailHTML: (args) =>
        emailLayout(
          'Reset your password',
          emailText(
            'Someone asked to reset the password for your VTEGI website admin account. The link below works for one hour.',
          ) +
            emailButton(`${adminUrl}/admin/reset/${args?.token}`, 'Choose a new password') +
            emailText(
              '<br>If you didn’t ask for this, ignore this email: your password stays the same.',
            ),
        ),
    },
  },
  access: {
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      // Only admins can grant or change roles.
      access: { create: isAdminField, update: isAdminField },
      admin: { description: 'Admins manage users and settings. Editors manage content.' },
    },
  ],
  hooks: {
    beforeChange: [
      // The very first account (created on /admin/create-first-user) becomes the admin.
      async ({ data, operation, req }) => {
        if (operation !== 'create') return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
  },
}
