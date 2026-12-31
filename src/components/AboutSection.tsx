import React from 'react'
import {
  CheckCircle2,
  MapPin,
  ShieldAlert,
} from 'lucide-react'
import { ASHRAM } from '../data/ashram'

const HIGHLIGHTS = [
  'Established since 1978 in the Shri Bhagwan Bhajan Ashram tradition',
  '100+ ventilated AC & Non-AC rooms around sunlit courtyards',
  'Pure desi-ghee Satvik Bhojanalaya (no onion, no garlic)',
  'Annual 40-day classical Shravan Ras Lila & Ram Lila (free entry)',
  '8–10 minute walk to ISKCON Krishna Balaram Mandir',
  'On-site parking & continuous e-rickshaws outside the gate',
] as const

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[var(--bg-ivory)] pt-20 pb-20 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.18] text-[var(--ink-espresso)] sm:text-4xl lg:text-[42px]">
            A peaceful sanctuary in sacred Raman Reti
          </h2>
          <p className="mt-5 max-w-[65ch] text-[17px] leading-[1.7] text-[var(--ink-secondary)]">
            For over four decades, {ASHRAM.name} has welcomed visiting devotees, joint families,
            and kirtan mandalis seeking simple, dignified shelter in Vrindavan. Set opposite Shanti
            Sadan on Raman Reti Marg, the campus offers wide verandahs, shady courtyard paths, and
            calm spaces for morning japa between temple darshans.
          </p>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[15px] leading-snug text-[var(--ink-espresso)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--brand-saffron)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-[var(--warn-border)] bg-[var(--warn-bg)] p-4.5 sm:p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[#9c5200]"
                aria-hidden="true"
              />
              <div className="text-sm leading-relaxed text-[var(--warn-ink)]">
                <p className="font-semibold text-[var(--ink-espresso)]">
                  Important fraud-prevention notice for pilgrims
                </p>
                <p className="mt-1">
                  Cybercrime advisories warn against fake booking websites and sponsored ads posing
                  as Vrindavan dharamshalas. {ASHRAM.shortName} registers guests at the physical
                  counter — never transfer advance money to unknown UPI IDs or QR codes. Report
                  suspicious links to{' '}
                  <a
                    href={ASHRAM.cybercrimeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-2 hover:text-[var(--brand-saffron)]"
                  >
                    cybercrime.gov.in
                  </a>{' '}
                  or call helpline <span className="font-semibold tabular-nums">{ASHRAM.cyberHelpline}</span>.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#rooms"
              className="inline-flex items-center justify-center rounded-lg bg-saffron-cta px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(184,61,0,0.65)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
            >
              View Room Categories
            </a>
            <a
              href={ASHRAM.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-espresso)] transition-colors hover:bg-[var(--surface-sand)]"
            >
              <MapPin className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
              Open on Google Maps
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[430px] lg:mx-0 lg:ml-auto">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-sand)] shadow-[var(--shadow-elevated)]">
            <img
              src="/images/fogla-ashram-marble-atrium.webp"
              width={765}
              height={1020}
              loading="lazy"
              alt="Three-storey marble interior atrium beneath a translucent skylight inside Shri Fogla Ashram"
              className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-[1.025]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#f5dfc1]/35 bg-[#240a04]/84 p-4 text-[#fefbf5] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-semibold text-[#fde4a3] tabular-nums">
                    Since {ASHRAM.established}
                  </div>
                  <div className="text-xs text-[#f0dfd0]">
                    Over four decades of pilgrim seva
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[#fde4a3]/40 bg-[#4b1707]/80 px-3 py-1 text-xs font-semibold text-[#fde4a3] tabular-nums">
                  {ASHRAM.rating} / 5 Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
