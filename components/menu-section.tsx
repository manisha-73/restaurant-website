import { cms } from '@/lib/cms'
import { MenuBrowser, type MenuCategoryData } from './menu-browser'
import { SectionHeading } from './section-heading'

export async function MenuSection() {
  const entries = await cms.getEntries('menu')
  const categories: MenuCategoryData[] = entries
    .map((e) => ({ slug: e.slug, ...e.data }))
    .sort((a, b) => a.order - b.order)

  return (
    <section id="menu" aria-labelledby="menu-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8">
        <SectionHeading
          id="menu-title"
          eyebrow="Speisekarte"
          title={
            <>
              La <em className="text-gilded">Carta</em>
            </>
          }
          description="Unsere komplette Speise- und Getränkekarte. Speisen bestellen Sie direkt per WhatsApp zur Abholung."
        />
        <MenuBrowser categories={categories} />
      </div>
    </section>
  )
}
