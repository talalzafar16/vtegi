import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'

import { PageHero } from '@/components/ui/page-hero'
import { Section } from '@/components/ui/section'
import { Heading } from '@/components/ui/typography'
import { getPartnerCategories, getPartners } from '@/lib/cms'
import { asMedia } from '@/lib/media'

export const metadata: Metadata = {
  title: 'Partners',
  description:
    'VTEGI works with leading distributors and hardware, software, security and cloud vendors.',
}

/** Sections in the order of Partner Categories; empty categories are left out. */
export default async function PartnersPage() {
  const [categories, partners] = await Promise.all([getPartnerCategories(), getPartners()])
  const groups = categories
    .map((category) => ({
      value: category.slug,
      title: category.title,
      partners: partners.filter((p) =>
        typeof p.partnerCategory === 'object'
          ? p.partnerCategory.id === category.id
          : p.partnerCategory === category.id,
      ),
    }))
    .filter((group) => group.partners.length > 0)

  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Technology from vendors you already trust."
        intro="We keep adding hardware, software, security and cloud vendors so we can deliver the right solution for every client."
      >
        <nav aria-label="Partner categories" className="flex flex-wrap gap-2">
          {groups.map((group) => (
            <a
              key={group.value}
              href={`#${group.value}`}
              className="rounded-full border border-white/20 px-4 py-2 text-sm hover:border-white"
            >
              {group.title} <span className="text-ink-500">{group.partners.length}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      {groups.map((group, i) => (
        <Section key={group.value} id={group.value} tone={i % 2 ? 'muted' : 'light'}>
          <Heading size="lg">{group.title}</Heading>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {group.partners.map((partner) => {
              const logo = asMedia(partner.logo)
              return (
                <li key={partner.id}>
                  <a
                    href={partner.website ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-32 flex-col items-center justify-center gap-3 rounded-xl border border-ink-200 bg-white p-4 transition hover:border-ink-900 hover:shadow-lg dark:border-transparent dark:bg-ink-100 dark:hover:border-brand-500"
                  >
                    {logo?.url && (
                      <Image
                        src={logo.url}
                        alt=""
                        width={logo.width ?? 240}
                        height={logo.height ?? 120}
                        className="h-12 w-full object-contain"
                      />
                    )}
                    <span className="text-xs font-medium text-ink-600">{partner.name}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="absolute top-3 right-3 size-4 text-ink-300 transition group-hover:text-ink-900"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </Section>
      ))}
    </>
  )
}
