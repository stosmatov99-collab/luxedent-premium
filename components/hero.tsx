'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-48 md:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-accent"
          >
            Premium dental care
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl"
          >
            A smile crafted with <em className="italic">quiet precision</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            LuxeDent pairs world-class clinicians with an atmosphere designed
            for calm. Dentistry, elevated to an art form.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#appointment"
              className="rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              Book an appointment
            </a>
            <a
              href="#services"
              className="rounded-full border border-border bg-card px-8 py-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              Explore services
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-20"
        >
          <div className="overflow-hidden rounded-3xl md:rounded-4xl">
            <Image
              src="/images/hero-clinic.png"
              alt="LuxeDent clinic interior with a warm, minimalist reception"
              width={1600}
              height={900}
              priority
              className="h-[320px] w-full object-cover md:h-[560px]"
            />
          </div>
          <div className="absolute bottom-6 left-6 hidden rounded-2xl border border-white/30 bg-white/60 px-6 py-4 backdrop-blur-md md:block">
            <p className="font-serif text-2xl text-foreground">
              Est. 2009 — Zurich
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              A clinic designed like a sanctuary
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
