import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Stats } from '@/components/stats'
import { Services } from '@/components/services'
import { Technology } from '@/components/technology'
import { Doctors } from '@/components/doctors'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { AppointmentCta } from '@/components/appointment-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Technology />
        <Doctors />
        <Testimonials />
        <Faq />
        <AppointmentCta />
      </main>
      <SiteFooter />
    </>
  )
}
