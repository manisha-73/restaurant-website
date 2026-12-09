import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'
import { TiltCard } from './tilt-card'

const courses = [
  { course: 'Primo', dish: 'Burrata, heirloom tomato, pretzel crumb' },
  { course: 'Secondo', dish: 'Tagliatelle, Périgord truffle, Parmigiano' },
  { course: 'Hauptgang', dish: 'Osso buco, saffron risotto, gremolata' },
  { course: 'Dolce', dish: 'Schwarzwald tiramisu, sour cherry, gold leaf' },
]

export function ChefSpecial() {
  return (
    <section id="chef" aria-labelledby="chef-title" className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-8 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <TiltCard max={8} className="rounded-[2rem]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-gold/25">
              <Image
                src="/images/chef.png"
                alt="Head chef Matteo Brandl plating a dish"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute inset-x-6 bottom-6 [transform:translateZ(50px)]">
                <p className="font-serif text-3xl text-foreground">Matteo Brandl</p>
                <p className="text-xs uppercase tracking-[0.3em] text-gold">Chef de cuisine · born in Bolzano</p>
              </div>
            </div>
          </TiltCard>
          <div className="glass animate-float absolute -right-4 -top-6 hidden rounded-2xl px-5 py-4 md:block">
            <p className="font-serif text-3xl text-gold">2 ★</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Guide Michelin</p>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <SectionHeading
            id="chef-title"
            align="left"
            eyebrow="Chef’s Special"
            title={
              <>
                Il Menu <em className="text-gilded">Leone</em>
              </>
            }
            description="Raised between South Tyrol’s pine forests and his nonna’s kitchen in Verona, Matteo cooks the borderland. His four-course tasting menu changes with each new moon."
          />

          <ol className="glass flex flex-col rounded-3xl p-2">
            {courses.map((c) => (
              <li
                key={c.course}
                className="flex flex-col gap-1 border-b border-border/60 px-5 py-4 last:border-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="w-28 shrink-0 text-[10px] uppercase tracking-[0.3em] text-gold">{c.course}</span>
                <span className="font-serif text-xl text-foreground">{c.dish}</span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-6">
            <p className="font-serif text-4xl text-foreground">
              €89 <span className="text-base text-muted-foreground">per guest · wine pairing €55</span>
            </p>
            <a
              href={whatsappLink('Hallo! I would like to book the Menu Leone tasting experience.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-105"
            >
              <MessageCircle className="size-4" aria-hidden />
              Book the tasting
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
