import Image from 'next/image'
import { FadeIn, Stagger, StaggerItem } from '@/components/motion'

const doctors = [
  {
    name: 'Dr. Elena Marchetti',
    role: 'Cosmetic & Restorative Dentistry',
    bio: 'Twenty years perfecting the artistry of smile design across Milan and Zurich.',
    image: '/images/doctor-1.png',
  },
  {
    name: 'Dr. Henrik Lindqvist',
    role: 'Implantology & Oral Surgery',
    bio: 'Pioneer of guided implant surgery with over 4,000 successful placements.',
    image: '/images/doctor-2.png',
  },
  {
    name: 'Dr. Adrian Voss',
    role: 'Orthodontics & Aligner Therapy',
    bio: 'Specialist in invisible orthodontics and digitally planned tooth movement.',
    image: '/images/doctor-3.png',
  },
]

export function Doctors() {
  return (
    <section id="doctors" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
            Meet the doctors
          </p>
          <h2 className="font-serif text-4xl tracking-tight text-balance md:text-5xl">
            Clinicians with the hands of <em className="italic">artisans</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            Each member of our team is chosen for exceptional skill — and the
            rare ability to put you completely at ease.
          </p>
        </FadeIn>

        <Stagger className="mt-16 grid gap-6 md:grid-cols-3">
          {doctors.map((doctor) => (
            <StaggerItem key={doctor.name}>
              <article className="group">
                <div className="overflow-hidden rounded-3xl">
                  <Image
                    src={doctor.image}
                    alt={`Portrait of ${doctor.name}`}
                    width={600}
                    height={720}
                    className="aspect-[5/6] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2 pt-6">
                  <h3 className="font-serif text-2xl tracking-tight">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {doctor.role}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {doctor.bio}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
