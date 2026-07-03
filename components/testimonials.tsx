'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/motion'

const testimonials = [
  {
    quote:
      'I have never experienced dentistry like this. From the first consultation to the final result, every detail felt considered. My veneers look completely natural — even my dentist friends are stunned.',
    name: 'Sophie A.',
    detail: 'Porcelain veneers patient',
  },
  {
    quote:
      'After years of avoiding dentists, LuxeDent changed everything. The atmosphere is calming, the team is extraordinary, and my implant procedure was entirely painless. I only wish I had come sooner.',
    name: 'Marcus T.',
    detail: 'Implant patient',
  },
  {
    quote:
      'The aligner treatment fit seamlessly into my travel schedule. Remote monitoring, flawless communication, and a result that exceeded what I thought was possible for my smile.',
    name: 'Isabelle R.',
    detail: 'Aligner therapy patient',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)

  const current = testimonials[index]

  return (
    <section id="testimonials" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="rounded-3xl bg-primary px-6 py-16 text-primary-foreground md:rounded-4xl md:px-16 md:py-24">
            <p className="mb-10 text-center text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground/60">
              Patient stories
            </p>

            <div className="relative mx-auto min-h-[220px] max-w-3xl md:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <blockquote className="font-serif text-2xl leading-snug text-balance md:text-3xl">
                    {`“${current.quote}”`}
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="font-medium">{current.name}</p>
                    <p className="mt-1 text-sm text-primary-foreground/60">
                      {current.detail}
                    </p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:bg-primary-foreground/10"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="flex gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index
                        ? 'w-8 bg-primary-foreground'
                        : 'w-1.5 bg-primary-foreground/30'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:bg-primary-foreground/10"
                aria-label="Next testimonial"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
