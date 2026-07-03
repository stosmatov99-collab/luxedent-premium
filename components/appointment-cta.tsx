'use client'

import { useState, type FormEvent } from 'react'
import { FadeIn } from '@/components/motion'

export function AppointmentCta() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="appointment" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-border bg-card md:rounded-4xl">
            <div className="grid lg:grid-cols-2">
              <div className="flex flex-col justify-center px-8 py-14 md:px-14 md:py-20">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
                  Begin your journey
                </p>
                <h2 className="font-serif text-4xl tracking-tight text-balance md:text-5xl">
                  Your smile deserves a <em className="italic">first-class</em>{' '}
                  experience
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
                  Request an appointment and our concierge team will contact
                  you within one business hour to arrange your visit.
                </p>
                <div className="mt-8 flex flex-col gap-2 text-muted-foreground">
                  <p>
                    <span className="font-medium text-foreground">Phone</span>{' '}
                    — +41 44 000 00 00
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Email</span>{' '}
                    — hello@luxedent.example
                  </p>
                  <p>
                    <span className="font-medium text-foreground">
                      Address
                    </span>{' '}
                    — Bahnhofstrasse 21, 8001 Zurich
                  </p>
                </div>
              </div>

              <div className="border-t border-border bg-secondary/40 px-8 py-14 md:px-14 md:py-20 lg:border-l lg:border-t-0">
                {submitted ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <p className="font-serif text-3xl">Thank you</p>
                    <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                      Your request has been received. Our concierge team will
                      reach out within one business hour.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    aria-label="Appointment request form"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium"
                        >
                          Full name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Jane Doe"
                          className="rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label
                          htmlFor="phone"
                          className="text-sm font-medium"
                        >
                          Phone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+41 00 000 00 00"
                          className="rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@example.com"
                        className="rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium"
                      >
                        How can we help?
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your goals..."
                        className="resize-none rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
                    >
                      Request appointment
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
