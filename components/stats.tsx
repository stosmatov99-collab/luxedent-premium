'use client'

import { useRef, useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { Stagger, StaggerItem } from '@/components/motion'

const stats = [
  { value: 15, suffix: '+', label: 'Years of excellence' },
  { value: 12000, suffix: '+', label: 'Smiles transformed' },
  { value: 98, suffix: '%', label: 'Patient satisfaction' },
  { value: 4.9, suffix: '', label: 'Average rating', decimals: 1 },
]

function Counter({
  value,
  suffix,
  decimals = 0,
}: {
  value: number
  suffix: string
  decimals?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    let raf: number
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US')

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="py-20 md:py-28" aria-label="Clinic statistics">
      <div className="mx-auto max-w-6xl px-6">
        <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="flex flex-col items-center gap-2 bg-card px-6 py-12 text-center md:py-16"
            >
              <span className="font-serif text-5xl tracking-tight text-foreground md:text-6xl">
                <Counter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
