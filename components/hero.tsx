'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { ArrowDown, MessageCircle } from 'lucide-react'
import { restaurant, whatsappLink } from '@/lib/restaurant'

const floating = [
  { src: '/images/tagliatelle.png', alt: 'Truffle tagliatelle', className: 'right-[4%] top-[18%] size-40 md:size-64', depth: 40, delay: '0s' },
  { src: '/images/schnitzel.png', alt: 'Wiener schnitzel', className: 'right-[26%] bottom-[10%] size-28 md:size-44', depth: 70, delay: '-2s' },
  { src: '/images/tiramisu.png', alt: 'Black Forest tiramisu', className: 'left-[52%] top-[12%] hidden size-28 md:block lg:size-36', depth: 25, delay: '-4s' },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  function handleMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    ref.current.style.setProperty('--mx', x.toFixed(3))
    ref.current.style.setProperty('--my', y.toFixed(3))
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={handleMove}
      className="relative flex min-h-svh items-end overflow-hidden pb-16 pt-32 md:items-center md:pb-0"
      style={{ ['--mx' as string]: 0, ['--my' as string]: 0 }}
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-slow-zoom object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 [perspective:1000px]">
        {floating.map((f) => (
          <div
            key={f.src}
            className={`absolute ${f.className}`}
            style={{
              transform: `translate3d(calc(var(--mx) * ${f.depth}px), calc(var(--my) * ${f.depth}px), 0) rotateY(calc(var(--mx) * 20deg)) rotateX(calc(var(--my) * -20deg))`,
              transition: 'transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1)',
            }}
          >
            <div className="animate-float relative size-full" style={{ animationDelay: f.delay }}>
              <div className="absolute inset-0 rounded-full bg-gold/25 blur-3xl" />
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="256px"
                className="rounded-full object-cover shadow-2xl shadow-background ring-1 ring-gold/30"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="animate-rise text-xs uppercase tracking-[0.4em] text-gold" style={{ animationDelay: '0.1s' }}>
            München · Since 2011
          </p>
          <h1
            className="animate-rise mt-6 font-serif text-6xl leading-[0.95] text-balance text-foreground sm:text-7xl md:text-8xl lg:text-9xl"
            style={{ animationDelay: '0.25s' }}
          >
            Goldener <em className="text-gilded">Leone</em>
          </h1>
          <p
            className="animate-rise mt-6 max-w-md text-base leading-relaxed text-pretty text-muted-foreground md:text-lg"
            style={{ animationDelay: '0.45s' }}
          >
            {restaurant.tagline} Alpine butter meets Ligurian olive oil — a candlelit table where Munich and Milan share one menu.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '0.65s' }}>
            <a
              href="#reserve"
              className="rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground shadow-lg shadow-gold/20 transition-transform hover:scale-105"
            >
              Reserve a table
            </a>
            <a
              href={whatsappLink(`Hallo ${restaurant.name}! I'd like to place an order.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-foreground transition-colors hover:text-gold"
            >
              <MessageCircle className="size-4" aria-hidden />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <a
        href="#menu"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground hover:text-gold md:flex"
      >
        Discover
        <ArrowDown className="size-4 animate-bounce" aria-hidden />
      </a>
    </section>
  )
}
