import Image from 'next/image'
import { Camera, Heart } from 'lucide-react'
import { restaurant } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'

const posts = [
  { image: '/images/tagliatelle.png', likes: '2.1k', caption: 'Truffle season is here' },
  { image: '/images/hero.png', likes: '3.4k', caption: 'Friday night in the dining room' },
  { image: '/images/tiramisu.png', likes: '1.8k', caption: 'Schwarzwald meets Veneto' },
  { image: '/images/chef.png', likes: '4.2k', caption: 'Chef Matteo at the pass' },
  { image: '/images/wine.png', likes: '1.2k', caption: 'Barolo 2016, decanted' },
  { image: '/images/schnitzel.png', likes: '2.7k', caption: 'Golden, as it should be' },
]

export function InstagramFeed() {
  const url = `https://instagram.com/${restaurant.instagram}`
  return (
    <section aria-labelledby="insta-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="insta-title" align="left" eyebrow="Instagram" title={<>@{restaurant.instagram}</>} />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground hover:text-gold"
          >
            <Camera className="size-4" aria-hidden />
            Follow us
          </a>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {posts.map((p) => (
            <li key={p.caption}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl ring-1 ring-border"
              >
                <Image
                  src={p.image}
                  alt={p.caption}
                  fill
                  sizes="(min-width: 1024px) 200px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/70 p-3 text-center opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    <Heart className="size-4 fill-gold" aria-hidden />
                    {p.likes}
                  </span>
                  <span className="text-xs text-foreground">{p.caption}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
