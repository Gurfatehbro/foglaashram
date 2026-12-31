import React, { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { Hero, type StayDraft } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { GallerySection } from './components/GallerySection'
import { BhojanalayaSection } from './components/BhojanalayaSection'
import { RoomsSection } from './components/RoomsSection'
import { FacilitiesAndTemples } from './components/FacilitiesAndTemples'
import { ReviewsAndFaqs } from './components/ReviewsAndFaqs'
import { ContactAndFooter } from './components/ContactAndFooter'
import { InquiryModal } from './components/InquiryModal'

function toIsoDate(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const App: React.FC = () => {
  const defaultDates = useMemo(
    () => ({ checkIn: toIsoDate(7), checkOut: toIsoDate(9) }),
    [],
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [draft, setDraft] = useState<StayDraft>({
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    guests: '2',
    roomId: 'double-bed',
  })

  const openInquiryWith = (nextDraft: StayDraft) => {
    setDraft(nextDraft)
    setModalOpen(true)
  }

  const openInquiryForRoom = (roomId: string) => {
    setDraft((prev) => ({ ...prev, roomId }))
    setModalOpen(true)
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--brand-maroon)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header onOpenInquiry={() => setModalOpen(true)} />

      <main id="main-content">
        <Hero defaultDates={defaultDates} onQuickInquiry={openInquiryWith} />
        <AboutSection />
        <GallerySection />
        <BhojanalayaSection />
        <RoomsSection onSelectRoom={openInquiryForRoom} />
        <FacilitiesAndTemples />
        <ReviewsAndFaqs />
        <ContactAndFooter onOpenInquiry={() => setModalOpen(true)} />
      </main>

      <InquiryModal
        open={modalOpen}
        initialDraft={draft}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}

export default App
