import React, { useEffect, useRef, useState } from 'react'
import { Check, Copy, MessageCircle, Printer, ShieldCheck, X } from 'lucide-react'
import { ASHRAM, ROOMS } from '../data/ashram'
import type { StayDraft } from './Hero'

interface InquiryModalProps {
  open: boolean
  initialDraft: StayDraft
  onClose: () => void
}

interface FieldErrors {
  fullName?: string
  phone?: string
  dates?: string
}

const STORAGE_KEY = 'fogla_ashram_booking_request'

function formatDisplayDate(iso: string): string {
  if (!iso) return 'Not set'
  const parsed = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(parsed.getTime())) return iso
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}

function getNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T12:00:00`).getTime()
  const end = new Date(`${checkOut}T12:00:00`).getTime()
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 0
  return Math.round((end - start) / (1000 * 60 * 60 * 24))
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ open, initialDraft, onClose }) => {
  const [checkIn, setCheckIn] = useState(initialDraft.checkIn)
  const [checkOut, setCheckOut] = useState(initialDraft.checkOut)
  const [guests, setGuests] = useState(initialDraft.guests)
  const [roomId, setRoomId] = useState(initialDraft.roomId)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [savedSummary, setSavedSummary] = useState<string | null>(null)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [copied, setCopied] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const checkOutRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setCheckIn(initialDraft.checkIn)
    setCheckOut(initialDraft.checkOut)
    setGuests(initialDraft.guests)
    setRoomId(initialDraft.roomId)
    setErrors({})
    setSavedSummary(null)
    setWhatsappUrl('')
    setCopied(false)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, initialDraft, onClose])

  if (!open) return null

  const nights = getNights(checkIn, checkOut)
  const selectedRoom = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors: FieldErrors = {}
    if (nights < 1) {
      nextErrors.dates = 'Choose a check-out date at least one night after check-in.'
    }
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter the primary pilgrim’s full name.'
    }
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit contact number.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.dates) checkOutRef.current?.focus()
      else if (nextErrors.fullName) nameRef.current?.focus()
      else if (nextErrors.phone) phoneRef.current?.focus()
      return
    }

    const summaryLines = [
      `${ASHRAM.name} — Booking Request`,
      `Primary Pilgrim: ${fullName.trim()}`,
      `Contact Number: ${phone.trim()}`,
      `Check-In: ${formatDisplayDate(checkIn)}`,
      `Check-Out: ${formatDisplayDate(checkOut)} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
      `Guests: ${guests}`,
      `Room Category: ${selectedRoom.name} (${selectedRoom.cooling})`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      '',
      'Please confirm room availability. I understand registration is completed in person with original Govt. Photo ID and no advance online payment is required.',
    ].filter((line): line is string => line !== null)

    const text = summaryLines.join('\n')
    const url = `${ASHRAM.whatsappHref}?text=${encodeURIComponent(text)}`
    try {
      localStorage.setItem(STORAGE_KEY, text)
    } catch {
      // Ignore storage failures in private browsing.
    }
    setWhatsappUrl(url)
    setSavedSummary(text)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleCopy = async () => {
    if (!savedSummary) return
    try {
      await navigator.clipboard.writeText(savedSummary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140402]/75 p-4 backdrop-blur-xs sm:p-6 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-ivory)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-royal px-6 py-4.5 text-[#fefbf5] flex items-start justify-between gap-4">
          <div>
            <h2 id="inquiry-modal-title" className="font-display text-xl font-bold sm:text-2xl">
              Book Your Stay
            </h2>
            <p className="mt-1 text-xs text-[#ecdcc8]">
              {ASHRAM.name} · WhatsApp: {ASHRAM.phoneDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f5dfc1]/25 text-[#fefbf5] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close booking window"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 overscroll-contain">
          {savedSummary ? (
            <div aria-live="polite" className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[var(--trust-emerald-border)] bg-[var(--trust-emerald-bg)] p-4 text-sm text-[var(--trust-emerald)]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[var(--ink-espresso)]">
                    Opening WhatsApp ({ASHRAM.phoneDisplay})
                  </p>
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    Your booking request is ready to send on WhatsApp. If it did not open
                    automatically, click &ldquo;Open WhatsApp&rdquo; below. No online advance payment
                    has been charged.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl border border-[var(--border-warm)] bg-white p-4 font-sans text-sm leading-relaxed text-[var(--ink-espresso)]">
                {savedSummary}
              </pre>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f6e4e] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-saffron-cta px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] cursor-pointer"
                >
                  <Printer className="h-4 w-4 text-[var(--brand-saffron)]" aria-hidden="true" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => setSavedSummary(null)}
                  className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-espresso)] cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                    Check-In Date
                  </span>
                  <input
                    type="date"
                    name="modalCheckIn"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="h-11 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 text-sm tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                    Check-Out Date
                  </span>
                  <input
                    ref={checkOutRef}
                    type="date"
                    name="modalCheckOut"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    aria-invalid={Boolean(errors.dates)}
                    className="h-11 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 text-sm tabular-nums"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                    Guests
                  </span>
                  <select
                    name="modalGuests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-11 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 text-sm"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6+">6+ (Mandali / Group)</option>
                  </select>
                </label>
              </div>
              {errors.dates && (
                <p role="alert" className="-mt-2 text-xs font-semibold text-[#9a2000]">
                  {errors.dates}
                </p>
              )}

              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-[var(--ink-secondary)]">
                  Preferred Room Category
                </legend>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ROOMS.map((room) => {
                    const selected = room.id === roomId
                    return (
                      <label
                        key={room.id}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition-colors ${
                          selected
                            ? 'border-[var(--brand-saffron)] bg-[var(--surface-warm-tint)]'
                            : 'border-[var(--border-warm)] bg-white hover:bg-[var(--surface-sand)]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="modalRoomId"
                          value={room.id}
                          checked={selected}
                          onChange={() => setRoomId(room.id)}
                          className="mt-1 accent-[var(--brand-saffron)]"
                        />
                        <span>
                          <span className="block font-semibold text-[var(--ink-espresso)]">
                            {room.name}
                          </span>
                          <span className="text-xs text-[var(--ink-secondary)] tabular-nums">
                            {room.occupancy} · {room.cooling}
                          </span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                    Primary Pilgrim Name
                  </span>
                  <input
                    ref={nameRef}
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma…"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-11 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 text-sm"
                  />
                  {errors.fullName && (
                    <span role="alert" className="mt-1 block text-xs font-semibold text-[#9a2000]">
                      {errors.fullName}
                    </span>
                  )}
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                    Contact Mobile Number
                  </span>
                  <input
                    ref={phoneRef}
                    type="tel"
                    name="phone"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 98765 43210…"
                    aria-invalid={Boolean(errors.phone)}
                    className="h-11 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 text-sm tabular-nums"
                  />
                  {errors.phone && (
                    <span role="alert" className="mt-1 block text-xs font-semibold text-[#9a2000]">
                      {errors.phone}
                    </span>
                  )}
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]">
                  Special Notes (Optional)
                </span>
                <textarea
                  name="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ground floor request, senior citizen assistance, early arrival…"
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-white px-3 py-2 text-sm resize-y"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-warm)] bg-[var(--surface-sand)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
                <span className="tabular-nums">
                  {nights > 0
                    ? `${nights} ${nights === 1 ? 'night' : 'nights'} · ${selectedRoom.name}`
                    : 'Choose valid check-in and check-out dates'}
                </span>
                <span className="font-semibold text-[var(--trust-emerald)]">
                  Sends via WhatsApp · Zero online payment
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f6e4e] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-110 active:brightness-95 transition-[filter] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book Now on WhatsApp
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
