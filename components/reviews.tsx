import { Star } from 'lucide-react'
import { reviews } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'
import { TiltCard } from './tilt-card'

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHeading
          id="reviews-title"
          eyebrow="Ospiti · Gäste"
          title={
            <>
              Rated <em className="text-gilded">4.9</em> by 2,400 guests
            </>
          }
        />
        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <li key={r.name}>
              <TiltCard max={8} className="glass h-full rounded-3xl">
                <figure className="flex h-full flex-col gap-6 p-7">
                  <div className="flex gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        aria-hidden
                        className={i < r.rating ? 'size-4 fill-gold text-gold' : 'size-4 text-muted-foreground/40'}
                      />
                    ))}
                  </div>
                  <blockquote className="font-serif text-xl leading-snug text-pretty text-foreground">
                    {`“${r.text}”`}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center justify-between border-t border-border pt-5">
                    <span className="text-sm font-semibold text-foreground">{r.name}</span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold">{r.source}</span>
                  </figcaption>
                </figure>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
