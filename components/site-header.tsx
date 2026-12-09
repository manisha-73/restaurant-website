'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { restaurant } from '@/lib/restaurant'

const links = [
  { href: '#menu', label: 'Menu' },
  { href: '#chef', label: 'Chef' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 md:px-7',
          scrolled || open ? 'glass bg-background/80! shadow-2xl shadow-background/60' : 'border border-transparent',
        )}
      >
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl italic text-gold">GL</span>
          <span className="font-serif text-lg tracking-wide text-foreground">{restaurant.name}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reserve"
          className="hidden rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-105 md:inline-flex"
        >
          Reserve
        </a>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>

      <div
        id="mobile-nav"
        className={cn(
          'glass bg-background/90! mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl transition-all duration-500 md:hidden',
          open ? 'max-h-96 opacity-100' : 'pointer-events-none max-h-0 opacity-0',
        )}
      >
        <ul className="flex flex-col gap-1 p-4">
          {[...links, { href: '#reserve', label: 'Reserve a table' }].map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 font-serif text-2xl text-foreground hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
