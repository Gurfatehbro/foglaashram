import React, { useState } from 'react'
import { Check, ClipboardList, Info, Users } from 'lucide-react'
import { ASHRAM, ROOMS, type RoomFilter } from '../data/ashram'

const ROOM_FILTERS: { key: RoomFilter; label: string }[] = [
  { key: 'all', label: 'All Rooms (4)' },
  { key: 'non-ac', label: 'Non-AC' },
  { key: 'ac', label: 'AC Options' },
  { key: 'family', label: 'Family & Group' },
]

interface RoomsSectionProps {
  onSelectRoom: (roomId: string) => void
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onSelectRoom }) => {
  const [filter, setFilter] = useState<RoomFilter>('all')

  const visibleRooms =
    filter === 'all' ? ROOMS : ROOMS.filter((r) => r.filterTags.includes(filter))

  return (
    <section id="rooms" className="bg-[var(--bg-ivory)] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[var(--ink-espresso)] sm:text-4xl">
              Rooms for pilgrims, families &amp; mandalis
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
              Clean, quiet quarters arranged across traditional courtyard blocks and Shri Ji Sadan.
              Prevailing daily donation tariffs are confirmed directly at the reception counter.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter room categories"
            className="flex flex-wrap items-center gap-2"
          >
            {ROOM_FILTERS.map((f) => {
              const active = filter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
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

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleRooms.map((room) => (
            <article
              key={room.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-white)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative overflow-hidden bg-[var(--surface-sand)] aspect-[3/2]">
                <img
                  src={room.image}
                  width={room.width}
                  height={room.height}
                  loading="lazy"
                  alt={`${room.name} representative layout`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#240a04]/85 px-3 py-1 text-xs font-semibold text-[#fefbf5] backdrop-blur-sm tabular-nums">
                  <Users className="h-3.5 w-3.5 text-[#ebb02a]" aria-hidden="true" />
                  {room.occupancy}
                </span>
                <span className="absolute right-3.5 top-3.5 rounded-full bg-[#fefbf5]/95 px-3 py-1 text-xs font-semibold text-[var(--brand-maroon)] shadow-xs">
                  {room.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[var(--ink-espresso)]">
                    {room.name}
                  </h3>
                  <span className="rounded-full border border-[var(--trust-emerald-border)] bg-[var(--trust-emerald-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--trust-emerald)]">
                    Counter Tariff
                  </span>
                </div>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {room.description}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {room.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-sm text-[var(--ink-espresso)]"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[var(--brand-saffron)]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-4">
                    <div className="text-sm text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--ink-espresso)]">Cooling:</span>{' '}
                      {room.cooling}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectRoom(room.id)}
                      className="inline-flex items-center justify-center rounded-lg bg-saffron-cta px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_16px_-8px_rgba(184,61,0,0.65)] transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 cursor-pointer whitespace-nowrap"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-[1.65fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--surface-white)] shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-warm)] px-6 py-4">
              <h3 className="font-display text-xl font-bold text-[var(--ink-espresso)]">
                Room Comparison
              </h3>
              <span className="text-xs font-medium text-[var(--ink-secondary)]">
                Tariffs confirmed at desk
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-warm)] bg-[var(--surface-sand)] text-[var(--ink-secondary)]">
                    <th scope="col" className="px-5 py-3 font-semibold">Category</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Capacity</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Cooling</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Best For</th>
                    <th scope="col" className="px-5 py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-warm)]">
                  {ROOMS.map((room) => (
                    <tr key={room.id} className="hover:bg-[var(--surface-warm-tint)] transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-[var(--ink-espresso)]">
                        {room.name}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--ink-secondary)] tabular-nums whitespace-nowrap">
                        {room.occupancy}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--ink-secondary)] whitespace-nowrap">
                        {room.cooling}
                      </td>
                      <td className="px-4 py-3.5 text-[var(--ink-secondary)]">{room.bestFor}</td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectRoom(room.id)}
                          className="rounded-md border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--brand-saffron)] hover:bg-[var(--surface-sand)] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Book Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="rounded-2xl bg-royal p-6 text-[#fefbf5] shadow-[var(--shadow-card)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[#fde4a3]">
                <ClipboardList className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#fefbf5]">
                  Check-In Essentials
                </h3>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#eedec9]">
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Timings:</strong> Check-in{' '}
                    <span className="tabular-nums">{ASHRAM.checkIn}</span>, check-out{' '}
                    <span className="tabular-nums">{ASHRAM.checkOut}</span>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Original Photo ID:</strong> Aadhaar, Voter ID,
                    Passport, or Driving License required for every adult guest.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Carry a Brass Padlock:</strong> Repeat pilgrims
                    recommend bringing a personal lock and key for the door latch.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">In-Person Settlement:</strong> All donation
                    receipts are issued strictly at the ashram reception counter.
                  </span>
                </li>
              </ul>
            </div>
            <p className="mt-6 border-t border-[#f5dfc1]/20 pt-4 text-xs text-[#dbc4aa]">
              Room photographs represent typical layouts; exact furnishings vary between courtyard
              blocks and Shri Ji Sadan.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
