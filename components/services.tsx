import { Sparkles, ShieldCheck, Smile, Gem, Baby, Zap } from 'lucide-react'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion'

const services = [
  {
    icon: Gem,
    title: 'Porcelain Veneers',
    description:
      'Hand-layered ceramics, shaped and shaded to your face — indistinguishable from nature.',
  },
  {
    icon: Sparkles,
    title: 'Professional Whitening',
    description:
      'Clinically calibrated brightening that respects enamel and delivers a natural glow.',
  },
  {
    icon: ShieldCheck,
    title: 'Dental Implants',
    description:
      'Guided implant surgery with 3D planning for permanent, seamless restorations.',
  },
  {
    icon: Smile,
    title: 'Invisible Aligners',
    description:
      'Discreet orthodontics designed around your life, monitored remotely between visits.',
  },
  {
    icon: Baby,
    title: 'Family Dentistry',
    description:
      'Gentle preventive care for every age, in an environment children genuinely enjoy.',
  },
  {
    icon: Zap,
    title: 'Same-Day Restorations',
    description:
      'In-house milling means crowns and inlays crafted and placed in a single visit.',
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
            Services
          </p>
          <h2 className="font-serif text-4xl tracking-tight text-balance md:text-5xl">
            Every treatment, an act of <em className="italic">craft</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            From subtle refinement to complete transformation, each plan is
            designed around one patient: you.
          </p>
        </FadeIn>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <article className="group h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(60,50,30,0.18)]">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                  <service.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
