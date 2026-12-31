import React, { useState } from 'react'
import { ChevronDown, Quote, Star } from 'lucide-react'
import { ASHRAM, FAQS, REVIEW_THEMES } from '../data/ashram'

export const ReviewsAndFaqs: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <section id="reviews" className="bg-royal py-20 text-[#fefbf5] lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.4fr] lg:items-center lg:px-8">
          <div className="rounded-2xl border border-[#f5dfc1]/22 bg-white/[0.06] p-7 backdrop-blur-xs">
            <h2 className="font-display text-3xl font-bold text-[#fefbf5]">
              Pilgrim impressions
            </h2>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-6xl font-bold text-[#fde4a3] tabular-nums">
                {ASHRAM.rating}
              </span>
              <span className="text-base text-[#e6d0b7]">out of 5</span>
            </div>
            <div className="mt-3 flex items-center gap-1" aria-label="4.3 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < 4
                      ? 'fill-[#ebb02a] text-[#ebb02a]'
                      : 'fill-[#ebb02a]/35 text-[#ebb02a]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#ecdcc8]">
              Reflects {ASHRAM.reviewCountLabel} across Google Maps and Indian pilgrimage directories.
              Themes on the right summarize recurring visitor feedback.
            </p>
            <a
              href={ASHRAM.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-lg border border-[#fde4a3]/45 bg-[#240a04]/50 px-4 py-2.5 text-sm font-semibold text-[#fde4a3] transition-colors hover:bg-[#4b1707] hover:text-white"
            >
              Read Reviews on Google Maps
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {REVIEW_THEMES.map((theme) => (
              <div
                key={theme.label}
                className="relative overflow-hidden rounded-2xl border border-[#f5dfc1]/20 bg-white/[0.06] p-6 backdrop-blur-xs"
              >
                <Quote
                  className="pointer-events-none absolute right-5 top-5 h-9 w-9 text-[#fde4a3]/18"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-[#fde4a3]">{theme.label}</h3>
                <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-[#f2e5d4]">
                  {theme.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-[var(--bg-ivory)] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
              Visitor information &amp; FAQs
            </h2>
            <p className="mx-auto mt-3 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              Answers to the questions pilgrims ask most before arriving at Raman Reti Marg.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--border-warm)] rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-white)] shadow-[var(--shadow-card)] overflow-hidden">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              const panelId = `faq-panel-${idx}`
              const buttonId = `faq-button-${idx}`
              return (
                <div key={faq.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-warm-tint)] cursor-pointer"
                  >
                    <span className="font-display text-[17px] font-bold leading-snug text-[var(--ink-espresso)] sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[var(--brand-saffron)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
