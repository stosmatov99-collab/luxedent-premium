'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FadeIn } from '@/components/motion'

const faqs = [
  {
    question: 'What can I expect at my first visit?',
    answer:
      'Your first appointment is a relaxed 60-minute consultation. We take digital scans, discuss your goals, and create a personalized treatment plan — with complete transparency on options and pricing before anything begins.',
  },
  {
    question: 'Do you offer sedation or anxiety-friendly care?',
    answer:
      'Yes. Beyond our naturally calming environment, we offer nitrous oxide, oral sedation, and noise-canceling headphones. Many of our patients came to us specifically because of dental anxiety — and stayed.',
  },
  {
    question: 'How long do veneers and implants last?',
    answer:
      'With proper care, our porcelain veneers typically last 15–20 years, and implants can last a lifetime. Every restoration includes a comprehensive warranty and complimentary annual reviews.',
  },
  {
    question: 'Do you work with insurance?',
    answer:
      'We work with all major insurance providers and handle claims on your behalf. For treatments beyond coverage, we offer transparent, interest-free payment plans tailored to your situation.',
  },
  {
    question: 'Can treatment be completed in one visit?',
    answer:
      'Often, yes. Our in-house ceramic lab and same-day milling technology allow crowns, inlays, and many restorations to be designed, crafted, and placed within a single appointment.',
  },
]

function FaqItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="rounded-2xl border border-border bg-card transition-colors hover:border-foreground/20">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6"
      >
        <span className="text-lg font-medium">{faq.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground"
          aria-hidden="true"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 leading-relaxed text-muted-foreground md:px-8">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-28 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <FadeIn>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              FAQ
            </p>
            <h2 className="font-serif text-4xl tracking-tight text-balance md:text-5xl">
              Questions, <em className="italic">answered</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
              Everything you might want to know before your first visit. Still
              curious? We&apos;re one call away.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-col gap-3">
            {faqs.map((faq, index) => (
              <FaqItem
                key={faq.question}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
