import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/ashram'

type FilterKey = 'all' | GalleryPhoto['category']

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Photos' },
  { key: 'campus', label: 'Campus & Gates' },
  { key: 'halls', label: 'Halls & Dining' },
  { key: 'rooms', label: 'Rooms' },
]

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filteredPhotos =
    activeFilter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeFilter)

  const orderedPhotos = [
    ...filteredPhotos.filter((p) => p.orientation === 'landscape'),
    ...filteredPhotos.filter((p) => p.orientation === 'portrait'),
  ]
  const landscapePhotos = orderedPhotos.filter((p) => p.orientation === 'landscape')
  const portraitPhotos = orderedPhotos.filter((p) => p.orientation === 'portrait')

  const selectedPhoto = selectedIndex !== null ? orderedPhotos[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % orderedPhotos.length))
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + orderedPhotos.length) % orderedPhotos.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, orderedPhotos.length])

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key)
    setSelectedIndex(null)
  }

  return (
    <section id="gallery" className="bg-[var(--surface-sand)] py-20 lg:py-24 border-y border-[var(--border-warm)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
              Glimpses of Fogla Ashram
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              Real photographs of the peacock entrance gate, sunlit courtyards, Shri Ji Sadan wing,
              marble atrium, satsang hall, bhojanalaya, and representative room layouts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter photo gallery"
            className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:shrink-0"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.key
              const count =
                f.key === 'all'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === f.key).length
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(f.key)}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-[var(--brand-maroon)] text-[#fefbf5] shadow-sm'
                      : 'border border-[var(--border-strong)] bg-white text-[var(--ink-espresso)] hover:bg-[var(--surface-warm-tint)]'
                  }`}
                >
                  {f.label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 space-y-4">
          {landscapePhotos.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {landscapePhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="group relative overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--brand-maroon-deep)] text-left shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                  aria-label={`View photo: ${photo.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      alt={photo.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#1e0703]/85 via-[#1e0703]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1e0703]/65 text-[#fefbf5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden="true"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-3.5 bottom-3 text-[#fefbf5]">
                      <div className="text-sm font-semibold leading-snug">{photo.title}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {portraitPhotos.length > 0 && (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {portraitPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedIndex(landscapePhotos.length + idx)}
                  className="group relative overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--brand-maroon-deep)] text-left shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                  aria-label={`View photo: ${photo.title}`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      alt={photo.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#1e0703]/85 via-[#1e0703]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1e0703]/65 text-[#fefbf5] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden="true"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                    <div className="absolute inset-x-3.5 bottom-3 text-[#fefbf5]">
                      <div className="text-sm font-semibold leading-snug">{photo.title}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140402]/90 p-4 backdrop-blur-sm sm:p-6 overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#f5dfc1]/25 bg-[#1e0703] text-[#fefbf5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#f5dfc1]/15 px-5 py-3.5">
              <div className="min-w-0">
                <h3 id="lightbox-title" className="font-display text-lg font-semibold truncate">
                  {selectedPhoto.title}
                </h3>
                <p className="text-xs text-[#e6d0b7] tabular-nums">
                  {selectedPhoto.categoryLabel} · {selectedIndex + 1} of {orderedPhotos.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f5dfc1]/25 text-[#fefbf5] hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#120402] p-3 sm:p-5 overflow-hidden">
              <img
                src={selectedPhoto.src}
                width={selectedPhoto.width}
                height={selectedPhoto.height}
                alt={selectedPhoto.title}
                className="max-h-[64vh] w-auto max-w-full rounded-lg object-contain"
              />

              {orderedPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex - 1 + orderedPhotos.length) % orderedPhotos.length)
                    }
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5dfc1]/30 bg-[#240a04]/80 text-white hover:bg-[#4b1707] transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % orderedPhotos.length)}
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5dfc1]/30 bg-[#240a04]/80 text-white hover:bg-[#4b1707] transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-[#f5dfc1]/15 px-5 py-3.5 text-sm leading-relaxed text-[#ecdcc8]">
              {selectedPhoto.description}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
