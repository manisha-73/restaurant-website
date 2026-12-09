import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { ChefSpecial } from '@/components/chef-special'
import { Gallery3D } from '@/components/gallery-3d'
import { Reviews } from '@/components/reviews'
import { Reservation } from '@/components/reservation'
import { InstagramFeed } from '@/components/instagram-feed'
import { Location } from '@/components/location'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <MenuSection />
        <ChefSpecial />
        <Gallery3D />
        <Reviews />
        <Reservation />
        <InstagramFeed />
        <Location />
      </main>
      <SiteFooter />
    </>
  )
}
