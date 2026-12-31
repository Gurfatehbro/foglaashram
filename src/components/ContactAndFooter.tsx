import React, { useEffect, useState } from 'react'
import { CalendarDays, Clock, ExternalLink, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react'
import { ASHRAM, ROOMS } from '../data/ashram'
import { BrandMark } from './BrandMark'

const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Photo Gallery' },
  { href: '#bhojanalaya', label: 'Satvik Bhojanalaya' },
  { href: '#rooms', label: 'Rooms & Comparison' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#temples', label: 'Nearby Temples' },
  { href: '#faqs', label: 'Visitor FAQs' },
] as const

interface ContactAndFooterProps {
  onOpenInquiry: () => void
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({ onOpenInquiry }) => {
  const [showFloatingCta, setShowFloatingCta] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingCta(window.scrollY > 560)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <section
        id="contact"
        className="border-t border-[var(--border-warm)] bg-[var(--surface-sand)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
                Location &amp; direct counter registration
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                Located opposite Shanti Sadan on Raman Reti Marg, just minutes from ISKCON Temple
                and easily reachable from Mathura Junction by auto or cab.
              </p>

              <div className="mt-7 space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-4.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-saffron)]" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[var(--ink-espresso)]">Address</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {ASHRAM.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-4.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-saffron)]" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[var(--ink-espresso)]">
                      Reception Desk &amp; Check-In Hours
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)] tabular-nums">
                      Desk: {ASHRAM.deskHours} · Check-in {ASHRAM.checkIn} · Check-out {ASHRAM.checkOut}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-4.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-saffron)]" aria-hidden="true" />
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[var(--ink-espresso)]">
                      Call / WhatsApp for Inquiries
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)] tabular-nums">
                      <a
                        href={ASHRAM.phoneHref}
                        className="font-semibold text-[var(--ink-espresso)] underline underline-offset-2 hover:text-[var(--brand-saffron)]"
                      >
                        {ASHRAM.phoneDisplay}
                      </a>{' '}
                      ·{' '}
                      <a
                        href={ASHRAM.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--trust-emerald)] underline underline-offset-2 hover:text-[var(--ink-espresso)]"
                      >
                        WhatsApp Desk
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={ASHRAM.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-saffron-cta px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_-10px_rgba(184,61,0,0.65)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {ASHRAM.phoneDisplay}
                </a>
                <a
                  href={ASHRAM.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--trust-emerald-border)] bg-[var(--trust-emerald-bg)] px-5 py-3 text-sm font-semibold text-[var(--trust-emerald)] transition-colors hover:bg-[#d8f1e6]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={ASHRAM.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-espresso)] transition-colors hover:bg-[var(--surface-warm-tint)]"
                >
                  <MapPin className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
                  Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-6 shadow-[var(--shadow-elevated)] sm:p-7">
              <h3 className="font-display text-2xl font-bold text-[var(--ink-espresso)]">
                Prepare Your Stay Checklist
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Save your preferred dates, guest count, and room category locally so you have a
                clean printable summary ready for the reception counter.
              </p>

              <ul className="mt-5 divide-y divide-[var(--border-warm)] border-y border-[var(--border-warm)]">
                {ROOMS.map((room) => (
                  <li
                    key={room.id}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span className="font-semibold text-[var(--ink-espresso)]">{room.name}</span>
                    <span className="text-[var(--ink-secondary)] tabular-nums whitespace-nowrap">
                      {room.occupancy}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2 rounded-lg border border-[var(--trust-emerald-border)] bg-[var(--trust-emerald-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--trust-emerald)]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>No advance online fee — all registration settled on arrival</span>
              </div>

              <button
                type="button"
                onClick={onOpenInquiry}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-saffron-cta px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_22px_-10px_rgba(184,61,0,0.65)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
              >
                <CalendarDays className="h-4.5 w-4.5" aria-hidden="true" />
                Open Stay Checklist Form
              </button>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-white shadow-[var(--shadow-card)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-warm)] bg-[var(--surface-warm-tint)] px-5 py-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-medium text-[var(--ink-espresso)]">
                <MapPin className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
                <span>Raman Reti Marg, Vrindavan</span>
                <span className="text-[var(--ink-subtle)] tabular-nums">({ASHRAM.coordinatesLabel})</span>
              </div>
              <a
                href={ASHRAM.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--brand-saffron)] hover:text-[var(--brand-saffron-hover)] transition-colors"
              >
                Open Full Google Map
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="OpenStreetMap showing Shri Fogla Ashram area on Raman Reti Marg, Vrindavan"
              src={ASHRAM.osmEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0"
            />
          </div>
        </div>
      </section>

      <footer className="bg-royal pt-14 pb-24 text-[#ecdcc8] md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 pb-10 border-b border-[#f5dfc1]/18 md:grid-cols-[1.35fr_0.8fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <BrandMark className="h-10 w-10 shrink-0" />
                <div>
                  <div className="font-display text-lg font-bold text-[#fefbf5]" translate="no">
                    {ASHRAM.name}
                  </div>
                  <div className="text-xs font-medium text-[#fde4a3]">
                    {ASHRAM.lineage} · Est. {ASHRAM.established}
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#e6d3bd]">
                Traditional pilgrim dharamshala rated {ASHRAM.rating}&nbsp;★ ({ASHRAM.reviewCountLabel})
                on Raman Reti Marg — 800&nbsp;m from ISKCON Temple and minutes from Prem Mandir and
                Shri Banke Bihari Ji Mandir.
              </p>
              <p className="mt-4 font-deva text-base text-[#fde4a3]" translate="no">
                {ASHRAM.devaSubtitle}
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#fde4a3]">Explore</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#e6d3bd] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-bold text-[#fde4a3]">Visitor Details</h3>
              <address className="mt-4 space-y-2 text-sm not-italic text-[#e6d3bd]">
                <p>{ASHRAM.addressFull}</p>
                <p className="tabular-nums">Check-in {ASHRAM.checkIn} · Check-out {ASHRAM.checkOut}</p>
                <p className="tabular-nums">
                  <a
                    href={ASHRAM.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#fde4a3] hover:text-white transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {ASHRAM.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={ASHRAM.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#86efac] hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp Inquiry Desk
                  </a>
                </p>
                <p>
                  <a
                    href={ASHRAM.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#fde4a3] hover:text-white transition-colors"
                  >
                    Open Google Maps Listing
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs text-[#cbb197] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {ASHRAM.name}, Vrindavan.</p>
            <p>
              Confirm current tariffs &amp; room availability at reception. Room photos show
              representative layouts.
            </p>
          </div>
        </div>
      </footer>

      <div
        aria-hidden={!showFloatingCta}
        className={`no-print fixed bottom-5 right-5 z-30 hidden items-center gap-2.5 transition-[opacity,transform] duration-200 md:flex ${
          showFloatingCta
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <a
          href={ASHRAM.phoneHref}
          tabIndex={showFloatingCta ? 0 : -1}
          className="inline-flex items-center gap-2 rounded-full border border-[#fde4a3]/30 bg-[#240a04]/92 px-4 py-2.5 text-sm font-semibold text-[#fefbf5] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#4b1707] tabular-nums"
        >
          <Phone className="h-4 w-4 text-[#ebb02a]" aria-hidden="true" />
          {ASHRAM.phoneDisplay}
        </a>
        <a
          href={ASHRAM.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showFloatingCta ? 0 : -1}
          className="inline-flex items-center gap-2 rounded-full border border-[#fde4a3]/30 bg-[#240a04]/92 px-4 py-2.5 text-sm font-semibold text-[#fefbf5] shadow-lg backdrop-blur-sm transition-colors hover:bg-[#4b1707]"
        >
          <MapPin className="h-4 w-4 text-[#ebb02a]" aria-hidden="true" />
          Maps
        </a>
        <button
          type="button"
          onClick={onOpenInquiry}
          tabIndex={showFloatingCta ? 0 : -1}
          className="inline-flex items-center gap-2 rounded-full bg-saffron-cta px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(36,17,11,0.55)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
        >
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          Plan Stay
        </button>
      </div>

      <div
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-strong)] bg-[var(--bg-ivory)]/96 px-4 py-3 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[var(--trust-emerald)]">
              Counter Registration Only
            </div>
            <div className="truncate text-xs text-[var(--ink-secondary)]">
              No online advance fee
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={ASHRAM.phoneHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-white text-[var(--ink-espresso)]"
              aria-label={`Call ${ASHRAM.phoneDisplay}`}
            >
              <Phone className="h-4.5 w-4.5 text-[var(--brand-saffron)]" aria-hidden="true" />
            </a>
            <a
              href={ASHRAM.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-white text-[var(--ink-espresso)]"
              aria-label="Open Fogla Ashram on Google Maps"
            >
              <MapPin className="h-4.5 w-4.5 text-[var(--brand-saffron)]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="h-10 rounded-lg bg-saffron-cta px-4 text-sm font-semibold text-white shadow-sm cursor-pointer whitespace-nowrap"
            >
              Plan Stay
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
