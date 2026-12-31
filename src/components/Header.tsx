import React, { useEffect, useState } from 'react'
import { MapPin, Menu, Phone, Star, X, Clock } from 'lucide-react'
import { ASHRAM } from '../data/ashram'
import { BrandMark } from './BrandMark'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#bhojanalaya', label: 'Bhojanalaya' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#temples', label: 'Nearby Temples' },
  { href: '#faqs', label: 'FAQs' },
  { href: '#contact', label: 'Location' },
] as const

interface HeaderProps {
  onOpenInquiry: () => void
}

export const Header: React.FC<HeaderProps> = ({ onOpenInquiry }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <div className="no-print bg-[var(--brand-maroon)] text-[#f7ecdb] text-xs sm:text-[13px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            <span className="font-deva text-[#fde4a3] tracking-wide" translate="no">
              {ASHRAM.devaTitle}
            </span>
            <span className="hidden text-[#9c7866] sm:inline" aria-hidden="true">
              |
            </span>
            <span className="truncate text-[#ead9c4]">{ASHRAM.addressShort}</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="hidden items-center gap-1.5 text-[#f7ecdb] md:inline-flex">
              <Star className="h-3.5 w-3.5 fill-[#ebb02a] text-[#ebb02a]" aria-hidden="true" />
              <span className="font-semibold">{ASHRAM.rating}</span>
              <span className="text-[#d4bfa2]">({ASHRAM.reviewCountLabel})</span>
            </span>
            <span className="hidden items-center gap-1.5 text-[#ead9c4] lg:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#ebb02a]" aria-hidden="true" />
              Desk {ASHRAM.deskHours.replace(' (All 7 Days)', '')}
            </span>
            <a
              href={ASHRAM.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#f7ecdb] hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#ebb02a]" aria-hidden="true" />
              <span>{ASHRAM.phoneDisplay}</span>
            </a>
            <a
              href={ASHRAM.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#fde4a3] hover:text-white transition-colors"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      <header className="no-print sticky top-0 z-40 border-b border-[var(--border-warm)] bg-[#fefbf5]/94 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 group"
            aria-label={`${ASHRAM.name} — Back to top`}
          >
            <BrandMark className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.04]" />
            <div className="min-w-0 leading-tight">
              <div className="font-display text-[17px] font-bold tracking-wide text-[var(--ink-espresso)] sm:text-[18px]" translate="no">
                {ASHRAM.shortName}
              </div>
              <div className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-saffron)]">
                Raman Reti, Vrindavan
              </div>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-underline text-[15px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-espresso)] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-saffron-cta px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(184,61,0,0.65)] transition-[transform,box-shadow,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 active:brightness-95 cursor-pointer whitespace-nowrap"
            >
              Plan Your Stay
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-warm)] bg-white text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] transition-colors lg:hidden cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="no-print fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          id="mobile-nav-drawer"
        >
          <div
            className="absolute inset-0 bg-[#1e0703]/60 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 flex h-full w-[min(320px,86vw)] flex-col bg-[var(--bg-ivory)] shadow-2xl overscroll-contain">
            <div className="flex items-center justify-between border-b border-[var(--border-warm)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-8 w-8" />
                <span className="font-display text-base font-bold text-[var(--ink-espresso)]" translate="no">
                  {ASHRAM.shortName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-warm)] text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3.5 py-3 text-base font-medium text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-5 border-t border-[var(--border-warm)] pt-5 px-2 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenInquiry()
                  }}
                  className="w-full rounded-lg bg-saffron-cta px-4 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-105 active:brightness-95 transition-[filter,transform] cursor-pointer"
                >
                  Plan Your Stay
                </button>
                <a
                  href={ASHRAM.phoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
                  Call {ASHRAM.phoneDisplay}
                </a>
                <a
                  href={ASHRAM.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] transition-colors"
                >
                  <MapPin className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
                  Open in Google Maps
                </a>
              </div>
            </nav>
            <div className="border-t border-[var(--border-warm)] bg-[var(--surface-sand)] px-5 py-3.5 text-xs text-[var(--ink-secondary)]">
              Direct counter registration only. No advance online payment required.
            </div>
          </div>
        </div>
      )}
    </>
  )
}
