import { MessageCircle } from 'lucide-react'
import { restaurant, whatsappLink } from '@/lib/restaurant'

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-border py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:px-8 md:text-left">
          <div>
            <p className="font-serif text-3xl text-foreground">
              <span className="italic text-gold">Goldener</span> Leone
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">{restaurant.tagline}</p>
          </div>
          <p className="text-xs text-muted-foreground">
            {`© ${new Date().getFullYear()} ${restaurant.name} GmbH · ${restaurant.address}`}
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink(`Hallo ${restaurant.name}! I'd like to place an order.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-2xl shadow-gold/30 transition-transform hover:scale-105 md:bottom-8 md:right-8"
      >
        <MessageCircle className="size-5" aria-hidden />
        <span className="hidden sm:inline">Order now</span>
        <span className="sr-only sm:hidden">Order on WhatsApp</span>
      </a>
    </>
  )
}
