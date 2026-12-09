import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'
import { restaurant, whatsappLink } from '@/lib/restaurant'
import { SectionHeading } from './section-heading'

export function Location() {
  const query = encodeURIComponent(restaurant.mapsQuery)
  return (
    <section id="visit" aria-labelledby="visit-title" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="visit-title"
            align="left"
            eyebrow="Find us"
            title={
              <>
                On <em className="text-gilded">Maximilianstraße</em>
              </>
            }
            description="Two minutes from the Nationaltheater. Valet parking available Friday and Saturday evenings."
          />
          <ul className="glass flex flex-col rounded-3xl p-2">
            {[
              { icon: MapPin, label: restaurant.address, href: `https://www.google.com/maps/search/?api=1&query=${query}` },
              { icon: Phone, label: restaurant.phoneDisplay, href: `tel:+${restaurant.whatsapp}` },
              { icon: MessageCircle, label: 'Chat on WhatsApp', href: whatsappLink('Hallo Goldener Leone!') },
              { icon: Mail, label: restaurant.email, href: `mailto:${restaurant.email}` },
            ].map(({ icon: Icon, label, href }) => (
              <li key={label} className="border-b border-border/60 last:border-0">
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 px-5 py-4 text-sm text-foreground transition-colors hover:text-gold"
                >
                  <Icon className="size-4 shrink-0 text-gold" aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-transform hover:scale-105"
          >
            <Navigation className="size-4" aria-hidden />
            Get directions
          </a>
        </div>

        <div className="glass relative min-h-[380px] overflow-hidden rounded-[2rem] p-2">
          <iframe
            title={`Map showing ${restaurant.name} at ${restaurant.address}`}
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-[380px] rounded-[1.6rem] border-0 [filter:invert(0.92)_hue-rotate(180deg)_sepia(0.35)_saturate(0.8)_brightness(0.9)]"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
