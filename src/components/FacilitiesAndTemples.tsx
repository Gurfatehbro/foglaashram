import React, { useState } from 'react'
import {
  BedDouble,
  Car,
  Clock,
  Droplets,
  Flame,
  Luggage,
  Navigation,
  Sparkles,
  Train,
  UtensilsCrossed,
} from 'lucide-react'
import { FACILITIES, NEARBY_PLACES, type TempleCategory } from '../data/ashram'

const ICON_MAP = {
  bed: BedDouble,
  utensils: UtensilsCrossed,
  car: Car,
  sparkles: Sparkles,
  droplets: Droplets,
  flame: Flame,
  luggage: Luggage,
  navigation: Navigation,
} as const

const PLACE_FILTERS: { key: TempleCategory; label: string }[] = [
  { key: 'all', label: 'All Places' },
  { key: 'walkable', label: 'Walkable & Nearby' },
  { key: 'historic', label: 'Historic Temples' },
  { key: 'transit', label: 'Transit Hubs' },
]

export const FacilitiesAndTemples: React.FC = () => {
  const [placeFilter, setPlaceFilter] = useState<TempleCategory>('all')

  const visiblePlaces =
    placeFilter === 'all'
      ? NEARBY_PLACES
      : NEARBY_PLACES.filter((p) => p.category === placeFilter)

  return (
    <>
      <section
        id="facilities"
        className="border-y border-[var(--border-warm)] bg-[var(--surface-sand)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
              Ashram facilities
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              Practical pilgrim essentials across the residential courtyards, dining hall, and
              entrance gate.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 border-t border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-2">
            {FACILITIES.map((item) => {
              const Icon = ICON_MAP[item.icon]
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 border-b border-[var(--border-warm)] py-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron-cta text-white shadow-[0_8px_16px_-8px_rgba(184,61,0,0.55)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-[var(--ink-espresso)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="temples" className="bg-[var(--bg-ivory)] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
                Nearby sacred temples &amp; transit
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                Approximate distances and local travel guidance starting from the Fogla Ashram
                peacock gate on Raman Reti Marg.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter nearby temples and transit"
              className="flex flex-wrap items-center gap-2"
            >
              {PLACE_FILTERS.map((f) => {
                const active = placeFilter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPlaceFilter(f.key)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[var(--brand-maroon)] text-[#fefbf5]'
                        : 'border border-[var(--border-strong)] bg-white text-[var(--ink-espresso)] hover:bg-[var(--surface-sand)]'
                    }`}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePlaces.map((place) => {
              const isTransit = place.category === 'transit'
              return (
                <article
                  key={place.id}
                  className="flex flex-col rounded-xl border border-[var(--border-warm)] bg-[var(--surface-white)] p-5 shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-sand)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-maroon)]">
                      {isTransit ? (
                        <Train className="h-3.5 w-3.5 text-[var(--brand-saffron)]" aria-hidden="true" />
                      ) : (
                        <Navigation className="h-3.5 w-3.5 text-[var(--brand-saffron)]" aria-hidden="true" />
                      )}
                      {place.categoryLabel}
                    </span>
                    <span className="font-display text-lg font-bold text-[var(--brand-saffron)] tabular-nums shrink-0">
                      {place.distance}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[19px] font-bold leading-snug text-[var(--ink-espresso)]">
                    {place.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {place.note}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="space-y-1.5 border-t border-[var(--border-warm)] pt-3.5 text-xs text-[var(--ink-secondary)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--ink-espresso)]">{place.mode}</span>
                        <span className="shrink-0 font-semibold text-[var(--trust-emerald)] tabular-nums">
                          {place.travelTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--brand-saffron)]" aria-hidden="true" />
                        <span>{place.timings}</span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
