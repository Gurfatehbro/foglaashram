import React, { useState } from 'react'
import { CalendarDays, MapPin, ShieldCheck, Star } from 'lucide-react'
import { ASHRAM, ROOMS } from '../data/ashram'

export interface StayDraft {
  checkIn: string
  checkOut: string
  guests: string
  roomId: string
}

interface HeroProps {
  defaultDates: { checkIn: string; checkOut: string }
  onQuickInquiry: (draft: StayDraft) => void
}

export const Hero: React.FC<HeroProps> = ({ defaultDates, onQuickInquiry }) => {
  const [checkIn, setCheckIn] = useState(defaultDates.checkIn)
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut)
  const [guests, setGuests] = useState('2')
  const [roomId, setRoomId] = useState('double-bed')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onQuickInquiry({ checkIn, checkOut, guests, roomId })
  }

  return (
    <section id="top" className="relative bg-[var(--bg-ivory)]">
      <div className="relative min-h-[600px] lg:min-h-[670px] flex items-center overflow-hidden bg-[var(--brand-maroon-deep)]">
        <img
          src="/images/fogla-ashram-courtyard.webp"
          width={1360}
          height={1020}
          alt="Sunlit main courtyard and red-terracotta residential wing inside Shri Fogla Ashram, Vrindavan"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-hero-veil" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-16 pb-36 sm:px-6 sm:pt-20 sm:pb-40 lg:px-8 lg:pt-22 lg:pb-44">
          <div className="max-w-3xl">
            <p className="hero-enter font-deva text-lg text-[#fde4a3] sm:text-xl" translate="no">
              {ASHRAM.devaSubtitle}
            </p>
            <h1 className="hero-enter-delay-1 mt-3 font-display text-4xl font-bold leading-[1.08] text-[#fefbf5] sm:text-5xl lg:text-[62px]">
              Shri Fogla Ashram
            </h1>
            <p className="hero-enter-delay-2 mt-4 max-w-[60ch] text-base leading-relaxed text-[#f1e4d3] sm:text-lg lg:text-[19px]">
              A peaceful pilgrim dharamshala on Raman Reti Marg, Vrindavan since {ASHRAM.established}.
              Over 100 sunlit courtyard rooms, pure desi-ghee Satvik Bhojanalaya, and an easy walk to
              ISKCON Temple.
            </p>

            <div className="hero-enter-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onQuickInquiry({ checkIn, checkOut, guests, roomId })}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-saffron-cta px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(0,0,0,0.55)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 cursor-pointer"
              >
                <CalendarDays className="h-4.5 w-4.5" aria-hidden="true" />
                Prepare Stay Checklist
              </button>
              <a
                href="#rooms"
                className="inline-flex items-center justify-center rounded-lg border border-[#f5dfc1]/55 bg-[#240a04]/50 px-6 py-3.5 text-[15px] font-semibold text-[#fefbf5] backdrop-blur-sm transition-colors duration-200 hover:bg-[#3a1207]/75 hover:border-[#fde4a3]"
              >
                Explore Rooms
              </a>
            </div>

            <dl className="hero-enter-delay-3 mt-10 grid max-w-2xl grid-cols-1 gap-5 border-t border-[#f5dfc1]/22 pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#e6d0b7]">Guest Rating</dt>
                <dd className="mt-1 flex items-center gap-1.5 font-display text-2xl font-semibold text-[#fefbf5] tabular-nums">
                  <span>{ASHRAM.rating}</span>
                  <Star className="h-4.5 w-4.5 fill-[#ebb02a] text-[#ebb02a]" aria-hidden="true" />
                </dd>
                <dd className="text-xs text-[#dbc4aa]">{ASHRAM.reviewCountLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#e6d0b7]">Accommodation</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#fefbf5] tabular-nums">
                  {ASHRAM.roomCount} Rooms
                </dd>
                <dd className="text-xs text-[#dbc4aa]">AC &amp; Non-AC courtyard wings</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#e6d0b7]">ISKCON Temple</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#fefbf5] tabular-nums">
                  800&nbsp;m
                </dd>
                <dd className="text-xs text-[#dbc4aa]">8–10&nbsp;min walk from gate</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div id="book" className="no-print relative z-20 mx-auto -mt-20 max-w-7xl px-4 sm:px-6 lg:-mt-24 lg:px-8">
        <form
          onSubmit={handleSubmit}
          aria-label="Quick stay planning bar"
          className="rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-5 shadow-[var(--shadow-elevated)] sm:p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_1.3fr_auto] lg:items-end">
            <label className="block">
              <span className="mb-1.5 flex h-5 items-center text-xs font-semibold text-[var(--ink-secondary)]">
                Check-In Date
              </span>
              <input
                type="date"
                name="checkIn"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="block h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 text-sm font-medium text-[var(--ink-espresso)] tabular-nums transition-colors hover:border-[var(--brand-saffron)]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex h-5 items-center text-xs font-semibold text-[var(--ink-secondary)]">
                Check-Out Date
              </span>
              <input
                type="date"
                name="checkOut"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="block h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 text-sm font-medium text-[var(--ink-espresso)] tabular-nums transition-colors hover:border-[var(--brand-saffron)]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex h-5 items-center text-xs font-semibold text-[var(--ink-secondary)]">
                Guests
              </span>
              <select
                name="guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="block h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 text-sm font-medium text-[var(--ink-espresso)] transition-colors hover:border-[var(--brand-saffron)]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6+">6+ (Mandali / Group)</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 flex h-5 items-center text-xs font-semibold text-[var(--ink-secondary)]">
                Preferred Room Category
              </span>
              <select
                name="roomId"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="block h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-ivory)] px-3 text-sm font-medium text-[var(--ink-espresso)] transition-colors hover:border-[var(--brand-saffron)]"
              >
                {ROOMS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} ({room.occupancy})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="h-11 rounded-lg bg-saffron-cta px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(184,61,0,0.65)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 cursor-pointer whitespace-nowrap"
            >
              Plan Stay
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-3.5 text-xs sm:text-[13px]">
            <div className="inline-flex items-center gap-2 font-medium text-[var(--trust-emerald)]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Counter registration only · Zero advance online payment or UPI links</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] tabular-nums">
              <MapPin className="h-3.5 w-3.5 text-[var(--brand-saffron)]" aria-hidden="true" />
              <span>Check-in {ASHRAM.checkIn} · Check-out {ASHRAM.checkOut} · Original photo ID required</span>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
