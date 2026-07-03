import Image from 'next/image'
import { FadeIn } from '@/components/motion'

const features = [
  {
    title: '3D Digital Scanning',
    description:
      'Impression-free diagnostics with micron-level accuracy — no molds, no discomfort.',
  },
  {
    title: 'Guided Laser Dentistry',
    description:
      'Minimally invasive soft-tissue treatment with faster healing and less anesthesia.',
  },
  {
    title: 'In-House Ceramic Lab',
    description:
      'Restorations designed, milled, and finished on-site by our master technicians.',
  },
]

export function Technology() {
  return (
    <section id="technology" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl md:rounded-4xl">
              <Image
                src="/images/technology.png"
                alt="LuxeDent treatment room with advanced 3D scanning equipment"
                width={900}
                height={1000}
                className="h-[380px] w-full object-cover md:h-[560px]"
              />
            </div>
          </FadeIn>

          <div className="order-1 lg:order-2">
            <FadeIn>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
                Technology
              </p>
              <h2 className="font-serif text-4xl tracking-tight text-balance md:text-5xl">
                Precision you can <em className="italic">feel</em>, not just
                see
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
                We invest in the world&apos;s most advanced dental technology —
                not for its own sake, but because it makes your care gentler,
                faster, and more exact.
              </p>
            </FadeIn>

            <div className="mt-10 flex flex-col gap-2">
              {features.map((feature, index) => (
                <FadeIn key={feature.title} delay={index * 0.1}>
                  <div className="flex gap-5 rounded-2xl p-5 transition-colors hover:bg-secondary/60">
                    <span
                      className="font-serif text-2xl text-accent"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium">{feature.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
