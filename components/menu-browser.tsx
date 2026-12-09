'use client'

import { useMemo, useRef, useState } from 'react'
import { Flame, Leaf, MessageCircle, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { whatsappLink } from '@/lib/restaurant'
import { additives, allergens } from '@/lib/allergens'

export type MenuItemData = {
  number: string
  name: string
  description?: string
  allergens?: string
  size?: string
  price: number
  spicy?: boolean
  vegetarian?: boolean
}

export type MenuCategoryData = {
  slug: string
  title: string
  subtitle?: string
  group: 'speisen' | 'getraenke'
  order: number
  note?: string
  items: MenuItemData[]
}

const groups = [
  { id: 'speisen', label: 'Speisen' },
  { id: 'getraenke', label: 'Getränke' },
] as const

const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })

export function MenuBrowser({ categories }: { categories: MenuCategoryData[] }) {
  const [group, setGroup] = useState<'speisen' | 'getraenke'>('speisen')
  const [activeSlug, setActiveSlug] = useState(categories.find((c) => c.group === 'speisen')?.slug ?? '')
  const [query, setQuery] = useState('')
  const listRef = useRef<HTMLDivElement>(null)

  const groupCategories = useMemo(() => categories.filter((c) => c.group === group), [categories, group])
  const q = query.trim().toLowerCase()

  const visible = useMemo(() => {
    if (q) {
      return categories
        .map((c) => ({
          ...c,
          items: c.items.filter((i) =>
            [i.name, i.description, i.number].some((v) => v?.toLowerCase().includes(q)),
          ),
        }))
        .filter((c) => c.items.length > 0)
    }
    return groupCategories.filter((c) => c.slug === activeSlug)
  }, [q, categories, groupCategories, activeSlug])

  function selectGroup(id: 'speisen' | 'getraenke') {
    setGroup(id)
    setActiveSlug(categories.find((c) => c.group === id)?.slug ?? '')
    setQuery('')
  }

  function selectCategory(slug: string) {
    setActiveSlug(slug)
    setQuery('')
    const top = listRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const resultCount = visible.reduce((n, c) => n + c.items.length, 0)

  return (
    <div className="mt-10 flex flex-col gap-6 md:mt-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Kartenbereich" className="glass grid grid-cols-2 gap-1 rounded-full p-1 sm:w-72">
          {groups.map((g) => {
            const selected = group === g.id && !q
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectGroup(g.id)}
                className={cn(
                  'rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition-all',
                  selected ? 'bg-primary text-primary-foreground shadow-lg shadow-gold/20' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {g.label}
              </button>
            )
          })}
        </div>

        <div className="relative sm:w-72">
          <label htmlFor="menu-search" className="sr-only">
            Karte durchsuchen
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Gericht suchen …"
            className="w-full rounded-full border border-input bg-background/40 py-3 pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:text-gold"
            >
              <X className="size-4" aria-hidden />
              <span className="sr-only">Suche löschen</span>
            </button>
          )}
        </div>
      </div>

      <nav aria-label="Kategorien" className="-mx-4 sm:mx-0">
        <ul className="flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
          {groupCategories.map((c) => {
            const active = !q && c.slug === activeSlug
            return (
              <li key={c.slug} className="shrink-0 snap-start">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(c.slug)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors',
                    active
                      ? 'border-gold bg-gold/15 text-gold'
                      : 'border-border text-muted-foreground hover:border-gold/50 hover:text-foreground',
                  )}
                >
                  {c.title}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div ref={listRef} className="scroll-mt-28" aria-live="polite">
        {q && (
          <p className="mb-4 text-sm text-muted-foreground">
            {resultCount === 0 ? `Keine Treffer für „${query}“.` : `${resultCount} Treffer für „${query}“`}
          </p>
        )}
        <div className="flex flex-col gap-8">
          {visible.map((c) => (
            <CategoryBlock key={c.slug} category={c} />
          ))}
        </div>
      </div>

      <AllergenLegend />
    </div>
  )
}

function CategoryBlock({ category }: { category: MenuCategoryData }) {
  return (
    <section aria-labelledby={`cat-${category.slug}`} className="glass animate-rise rounded-3xl p-4 sm:p-8">
      <header className="flex flex-col gap-1 border-b border-border pb-4">
        <h3 id={`cat-${category.slug}`} className="font-serif text-3xl text-foreground sm:text-4xl">
          {category.title}
        </h3>
        {category.subtitle && (
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{category.subtitle}</p>
        )}
      </header>
      <ul className="flex flex-col">
        {category.items.map((item) => (
          <MenuItemRow key={`${item.number}-${item.size ?? ''}`} item={item} orderable={category.group === 'speisen'} />
        ))}
      </ul>
      {category.note && (
        <p className="mt-4 rounded-2xl border border-gold/25 bg-gold/5 px-4 py-3 text-sm italic leading-relaxed text-muted-foreground">
          {category.note}
        </p>
      )}
    </section>
  )
}

function MenuItemRow({ item, orderable }: { item: MenuItemData; orderable: boolean }) {
  const price = euro.format(item.price)
  return (
    <li className="group flex flex-col gap-2 border-b border-border/50 py-4 last:border-0">
      <div className="flex items-baseline gap-3">
        <span className="w-7 shrink-0 text-xs tabular-nums text-gold/80">{item.number}</span>
        <h4 className="min-w-0 flex-1 font-serif text-xl leading-snug text-foreground text-pretty transition-colors group-hover:text-gold">
          {item.name}
          {item.spicy && (
            <Flame className="ml-1.5 inline size-4 -translate-y-0.5 text-destructive" aria-label="scharf" />
          )}
          {item.vegetarian && (
            <Leaf className="ml-1.5 inline size-4 -translate-y-0.5 text-gold" aria-label="vegetarisch" />
          )}
        </h4>
        <span className="shrink-0 font-serif text-xl tabular-nums text-gold">{price}</span>
      </div>
      {(item.description || item.size) && (
        <p className="text-sm leading-relaxed sm:pl-10 text-muted-foreground">
          {item.description}
          {item.description && item.size && ' · '}
          {item.size && <span className="text-foreground/80">{item.size}</span>}
        </p>
      )}
      {(item.allergens || orderable) && (
        <div className="flex items-center justify-between gap-3 sm:pl-10">
          <span className="text-[11px] tracking-wider text-muted-foreground/80">
            {item.allergens ? `Allergene: ${item.allergens.split(',').join(', ')}` : ''}
          </span>
          {orderable && (
            <a
              href={whatsappLink(`Hallo! Ich möchte bestellen: 1× Nr. ${item.number} ${item.name} (${price}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="size-3.5" aria-hidden />
              Bestellen
              <span className="sr-only">{`${item.name} per WhatsApp`}</span>
            </a>
          )}
        </div>
      )}
    </li>
  )
}

function AllergenLegend() {
  return (
    <details className="glass group rounded-3xl p-4 sm:p-6">
      <summary className="cursor-pointer list-none text-sm text-foreground marker:hidden">
        <span className="flex items-center justify-between gap-4">
          <span>
            <span className="block text-[11px] uppercase tracking-[0.3em] text-gold">Allergene & Zusatzstoffe</span>
            <span className="mt-1 block text-muted-foreground">Bitte informieren Sie uns über Allergien oder Unverträglichkeiten.</span>
          </span>
          <span aria-hidden className="text-2xl text-gold transition-transform group-open:rotate-45">
            +
          </span>
        </span>
      </summary>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <dl className="flex flex-col gap-2 text-sm">
          {Object.entries(allergens).map(([code, label]) => (
            <div key={code} className="flex gap-3">
              <dt className="w-6 shrink-0 font-semibold text-gold">{code}</dt>
              <dd className="text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
        <dl className="flex flex-col gap-2 text-sm">
          {Object.entries(additives).map(([code, label]) => (
            <div key={code} className="flex gap-3">
              <dt className="w-6 shrink-0 font-semibold text-gold">{code}</dt>
              <dd className="text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  )
}
