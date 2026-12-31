import React from 'react'
import { Clock, Sparkles, UtensilsCrossed } from 'lucide-react'
import { BHOJANALAYA_TIMINGS } from '../data/ashram'

export const BhojanalayaSection: React.FC = () => {
  return (
    <section id="bhojanalaya" className="bg-royal py-20 text-[#fefbf5] lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[auto_1fr] lg:gap-16 lg:px-8">
        <div className="mx-auto w-full max-w-[350px] lg:mx-0">
          <div className="relative overflow-hidden rounded-2xl border border-[#fde4a3]/30 bg-[#1e0703] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)]">
            <img
              src="/images/fogla-ashram-bhojanalaya.webp"
              width={382}
              height={510}
              loading="lazy"
              alt="Devotees seated inside Shri Krishna Satvik Bhojanalaya at Fogla Ashram"
              className="aspect-[3/4] w-full object-cover"
            />
            <div className="absolute inset-x-3.5 bottom-3.5 rounded-lg border border-[#fde4a3]/35 bg-[#1e0703]/86 px-3.5 py-2.5 text-center text-xs font-semibold text-[#fde4a3] backdrop-blur-sm">
              Pure Vegetarian · No Onion · No Garlic
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <h2 className="font-display text-3xl font-bold leading-[1.18] text-[#fefbf5] sm:text-4xl lg:text-[42px]">
            Shri Krishna Satvik Bhojanalaya
          </h2>
          <div className="mt-4 h-[3px] w-16 rounded-full bg-[var(--brand-gold)]" aria-hidden="true" />
          <p className="mt-5 max-w-[62ch] text-base leading-[1.7] text-[#eedec9] sm:text-[17px]">
            Fresh Vaishnava prasad meals are cooked daily in pure desi ghee without onion or garlic.
            Nominal meal tokens are issued at the reception counter prior to each seva session so
            pilgrims can return from darshan to calm, wholesome dining.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {BHOJANALAYA_TIMINGS.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl border border-[#f5dfc1]/20 bg-white/[0.06] p-4.5 backdrop-blur-xs"
              >
                <div className="flex items-center gap-2 text-[#fde4a3]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold tabular-nums">{slot.time}</span>
                </div>
                <h3 className="mt-2.5 font-sans text-[15px] font-semibold text-white">
                  {slot.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#e6d3bd]">{slot.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#f5dfc1]/18 pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <UtensilsCrossed className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
              <div className="text-sm text-[#ecdcc8]">
                <span className="font-semibold text-white">Traditional Seated Prasad:</span> Meals are
                served simply on community mats in the bright dining hall beside the residential courtyard.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
              <div className="text-sm text-[#ecdcc8]">
                <span className="font-semibold text-white">40-Day Shravan Ras Lila:</span> During the
                sacred monsoon month of Shravan, hereditary Brajwasi swaroops perform classical Ras Lila
                and Ram Lila on the ashram grounds with free entry for all devotees.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
