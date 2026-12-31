export const ASHRAM = {
  name: 'Shri Fogla Ashram',
  shortName: 'Fogla Ashram',
  devaTitle: 'श्री फोगला आश्रम',
  devaSubtitle: '॥ श्री भगवान भजनाश्रम · राधे राधे ॥',
  lineage: 'Shri Bhagwan Bhajan Ashram Tradition',
  established: '1978',
  roomCount: '100+',
  rating: '4.3',
  reviewCountLabel: '1,300+ pilgrim reviews',
  addressShort: 'Raman Reti Marg, Vrindavan 281121',
  addressFull: 'Raman Reti Marg, Opposite Shanti Sadan, Near ISKCON Temple, Vrindavan, Mathura, Uttar Pradesh 281121',
  deskHours: '8:00 AM – 9:00 PM (All 7 Days)',
  checkIn: '12:00 Noon',
  checkOut: '11:00 AM',
  mapsUrl: 'https://maps.app.goo.gl/HdWexAUjkAF1BNMd7',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.6735%2C27.5685%2C77.6935%2C27.5795&layer=mapnik&marker=27.5742%2C77.6836',
  coordinatesLabel: '27.574° N, 77.683° E',
  // Historical Vrindavan landline published across directories.
  // Replace with the verified trust desk number before going live.
  landlineDisplay: '(0565) 2540489',
  landlineHref: 'tel:+915652540489',
  cybercrimeUrl: 'https://www.cybercrime.gov.in',
  cyberHelpline: '1930',
} as const

export interface GalleryPhoto {
  id: string
  src: string
  width: number
  height: number
  title: string
  category: 'campus' | 'halls' | 'rooms'
  categoryLabel: string
  description: string
  orientation: 'landscape' | 'portrait'
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'courtyard',
    src: '/images/fogla-ashram-courtyard.webp',
    width: 1360,
    height: 1020,
    title: 'Main Courtyard & Inner Gate',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'Sunlit entrance courtyard bordered by shaded trees, manicured beds, and the red-terracotta residential wing leading to the Fogla Ashram gate.',
    orientation: 'landscape',
  },
  {
    id: 'main-gate',
    src: '/images/fogla-ashram-main-gate.webp',
    width: 1360,
    height: 785,
    title: 'Peacock Iron Gate on Raman Reti Marg',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'The iconic wrought-iron peacock gate opening directly onto Raman Reti Marg, displaying the Shri Bhagwan Bhajan Ashram & Fogla Ashram signboard.',
    orientation: 'landscape',
  },
  {
    id: 'shri-ji-sadan',
    src: '/images/fogla-ashram-shri-ji-sadan.webp',
    width: 1360,
    height: 1020,
    title: 'Shri Ji Sadan Wing',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'Three-storey Shri Ji Sadan guest block with covered portico, stainless-steel accessibility ramp, and visitor notice board reminding pilgrims of counter-only registration.',
    orientation: 'landscape',
  },
  {
    id: 'marble-atrium',
    src: '/images/fogla-ashram-marble-atrium.webp',
    width: 765,
    height: 1020,
    title: 'Marble Interior Atrium & Skylight',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'Bright three-storey interior courtyard floored in cool white marble beneath a vaulted translucent skylight, with steel-railed upper galleries.',
    orientation: 'portrait',
  },
  {
    id: 'verandah',
    src: '/images/fogla-ashram-verandah.webp',
    width: 1400,
    height: 789,
    title: 'Arched Sandstone Verandah & Walkway',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'Shaded ground-floor arched verandah and wide sunlit walkway connecting the residential quarters inside the ashram campus.',
    orientation: 'landscape',
  },
  {
    id: 'parking-wing',
    src: '/images/fogla-ashram-parking-wing.webp',
    width: 382,
    height: 510,
    title: 'Residential Block & On-Site Parking',
    category: 'campus',
    categoryLabel: 'Campus & Gates',
    description: 'Multi-storey block with enclosed jaali-screened balconies and open courtyard parking space for visiting pilgrim families.',
    orientation: 'portrait',
  },
  {
    id: 'satsang-hall',
    src: '/images/fogla-ashram-satsang-hall.webp',
    width: 287,
    height: 510,
    title: 'Satsang & Ras Lila Assembly Hall',
    category: 'halls',
    categoryLabel: 'Halls & Dining',
    description: 'Spacious carpeted hall where devotees gather for kirtan, discourses, and the annual Shravan month Ras Lila & Ram Lila celebrations.',
    orientation: 'portrait',
  },
  {
    id: 'bhojanalaya',
    src: '/images/fogla-ashram-bhojanalaya.webp',
    width: 382,
    height: 510,
    title: 'Shri Krishna Satvik Bhojanalaya',
    category: 'halls',
    categoryLabel: 'Halls & Dining',
    description: 'Community prasad dining hall where pure vegetarian Vaishnava meals are served without onion or garlic on traditional seated mats.',
    orientation: 'portrait',
  },
  {
    id: 'room-non-ac',
    src: '/images/fogla-ashram-room-standard-non-ac.webp',
    width: 1200,
    height: 800,
    title: 'Standard Non-AC Room',
    category: 'rooms',
    categoryLabel: 'Rooms',
    description: 'Representative layout of a ventilated twin-bed non-AC room with marble flooring, ceiling fan, wardrobe, and natural courtyard light.',
    orientation: 'landscape',
  },
  {
    id: 'room-double',
    src: '/images/fogla-ashram-room-double-bed.webp',
    width: 1200,
    height: 800,
    title: 'Double Bed Room',
    category: 'rooms',
    categoryLabel: 'Rooms',
    description: 'Representative layout featuring a solid wooden double bed, dressing mirror, writing desk, LED TV, and attached washroom.',
    orientation: 'landscape',
  },
  {
    id: 'room-triple',
    src: '/images/fogla-ashram-room-triple-bed.webp',
    width: 1200,
    height: 800,
    title: 'Triple Bed Room (AC)',
    category: 'rooms',
    categoryLabel: 'Rooms',
    description: 'Representative layout configured with one double bed and one single bed, split AC, ceiling fan, and attached western washroom.',
    orientation: 'landscape',
  },
  {
    id: 'room-four',
    src: '/images/fogla-ashram-room-four-bed.webp',
    width: 1200,
    height: 800,
    title: 'Four Bed Family Room (AC)',
    category: 'rooms',
    categoryLabel: 'Rooms',
    description: 'Representative family and mandali room layout with two double beds, split AC, wardrobe, desk, and spacious attached bath.',
    orientation: 'landscape',
  },
]

export type RoomFilter = 'all' | 'non-ac' | 'ac' | 'family'

export interface RoomCategory {
  id: string
  name: string
  occupancy: string
  cooling: string
  filterTags: RoomFilter[]
  badge: string
  bathroom: string
  bestFor: string
  image: string
  width: number
  height: number
  description: string
  features: string[]
}

export const ROOMS: RoomCategory[] = [
  {
    id: 'standard-non-ac',
    name: 'Standard Non-AC Room',
    occupancy: '2 Guests',
    cooling: 'Ceiling Fan',
    filterTags: ['all', 'non-ac'],
    badge: 'Pilgrim Classic',
    bathroom: 'Attached or nearby common washroom with geyser',
    bestFor: 'Solo sadhakas & couples',
    image: '/images/fogla-ashram-room-standard-non-ac.webp',
    width: 1200,
    height: 800,
    description: 'Simple, well-ventilated devotee room set across calm courtyard wings with cool marble flooring and solid wooden beds.',
    features: ['Twin or double wooden bed', 'Ceiling fan & daylight window', 'Wardrobe with lock latch', '24/7 RO water access'],
  },
  {
    id: 'double-bed',
    name: 'Double Bed Room',
    occupancy: '2 Guests',
    cooling: 'AC / Non-AC options',
    filterTags: ['all', 'ac', 'non-ac'],
    badge: 'Popular Choice',
    bathroom: 'Attached western washroom with geyser',
    bestFor: 'Couples & senior citizens',
    image: '/images/fogla-ashram-room-double-bed.webp',
    width: 1200,
    height: 800,
    description: 'Clean, comfortable room suited for longer spiritual stays, offering attached bath convenience and quiet rest between temple darshans.',
    features: ['Solid wooden double bed', 'Attached bath with geyser', 'LED TV & dressing mirror', 'Wardrobe & seating desk'],
  },
  {
    id: 'triple-bed',
    name: 'Triple Bed Room',
    occupancy: '3 Guests',
    cooling: 'Split AC & Fan',
    filterTags: ['all', 'ac', 'family'],
    badge: 'Small Families',
    bathroom: 'Attached western washroom with geyser',
    bestFor: 'Families of three',
    image: '/images/fogla-ashram-room-triple-bed.webp',
    width: 1200,
    height: 800,
    description: 'Balanced three-bed configuration combining one full double bed and one single bed for small families visiting Braj Dham.',
    features: ['1 double + 1 single bed', 'Split AC & ceiling fan', 'Attached bath with geyser', 'LED TV & seating chair'],
  },
  {
    id: 'four-bed',
    name: 'Four Bed Family Room',
    occupancy: '4–6 Guests',
    cooling: 'Split AC & Fan',
    filterTags: ['all', 'ac', 'family'],
    badge: 'Groups & Mandalis',
    bathroom: 'Spacious attached western washroom',
    bestFor: 'Large families & kirtan groups',
    image: '/images/fogla-ashram-room-four-bed.webp',
    width: 1200,
    height: 800,
    description: 'Generous multi-bed accommodation designed for joint families and kirtan mandalis wishing to stay together under one wing.',
    features: ['2 full double beds', 'Split AC & ceiling fan', 'Wardrobe & writing desk', 'Shared kitchenette for mandalis'],
  },
]

export const BHOJANALAYA_TIMINGS = [
  {
    id: 'morning',
    label: 'Morning Tea & Jalpan',
    time: '7:00 AM – 8:30 AM',
    detail: 'Light morning tea and sattvic breakfast served before morning temple darshan hours.',
  },
  {
    id: 'lunch',
    label: 'Afternoon Satvik Lunch',
    time: '11:30 AM – 1:30 PM',
    detail: 'Main midday prasad meal cooked in pure desi ghee with zero onion or garlic.',
  },
  {
    id: 'dinner',
    label: 'Evening Satvik Dinner',
    time: '7:30 PM – 9:00 PM',
    detail: 'Warm, light vegetarian dinner suited for pilgrims returning from evening aarti.',
  },
] as const

export const FACILITIES = [
  {
    icon: 'bed',
    title: '100+ Courtyard Rooms',
    description: 'AC and Non-AC wings arranged around airy, quiet inner courtyards and shaded verandahs.',
  },
  {
    icon: 'utensils',
    title: 'Satvik Bhojanalaya',
    description: 'Pure vegetarian Vaishnava meals prepared in desi ghee without onion or garlic.',
  },
  {
    icon: 'car',
    title: 'On-Site Parking',
    description: 'Open courtyard parking inside the campus gate for visiting family cars and two-wheelers.',
  },
  {
    icon: 'sparkles',
    title: 'Satsang & Ras Lila Hall',
    description: 'Carpeted community hall hosting kirtan, discourses, and the 40-day Shravan Ras Lila.',
  },
  {
    icon: 'droplets',
    title: '24/7 RO Drinking Water',
    description: 'Clean filtered drinking water available across residential wings throughout the day.',
  },
  {
    icon: 'flame',
    title: 'Hot Water Geysers',
    description: 'Electric geyser hot water available for early-morning Yamuna and Mangala Aarti baths.',
  },
  {
    icon: 'luggage',
    title: 'Luggage Cloakroom',
    description: 'Temporary bag storage available for early arrivals and departing pilgrims after checkout.',
  },
  {
    icon: 'navigation',
    title: 'E-Rickshaws at Gate',
    description: 'Frequent shared and private e-rickshaws wait right outside on Raman Reti Marg.',
  },
] as const

export type TempleCategory = 'all' | 'walkable' | 'historic' | 'transit'

export interface NearbyPlace {
  id: string
  name: string
  category: Exclude<TempleCategory, 'all'>
  categoryLabel: string
  distance: string
  travelTime: string
  mode: string
  timings: string
  note: string
}

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: 'iskcon',
    name: 'ISKCON Krishna Balaram Mandir',
    category: 'walkable',
    categoryLabel: 'Walkable & Nearby',
    distance: '800 m',
    travelTime: '8–10 mins',
    mode: 'On foot along Raman Reti Marg',
    timings: '4:30 AM – 1:00 PM, 4:30 PM – 8:30 PM',
    note: 'Direct peaceful walk straight from the ashram entrance gate.',
  },
  {
    id: 'prem-mandir',
    name: 'Prem Mandir Vrindavan',
    category: 'walkable',
    categoryLabel: 'Walkable & Nearby',
    distance: '1.5 km',
    travelTime: '5 mins',
    mode: 'E-rickshaw or 15 min walk',
    timings: '8:30 AM – 12:00 PM, 4:30 PM – 8:30 PM',
    note: 'Famous illuminated white Italian marble temple and evening light show.',
  },
  {
    id: 'banke-bihari',
    name: 'Shri Banke Bihari Ji Mandir',
    category: 'historic',
    categoryLabel: 'Historic Temple',
    distance: '1.6 km',
    travelTime: '5–10 mins',
    mode: 'E-rickshaw to Vidyapeeth crossing + short walk',
    timings: 'Seasonal (Summer & Winter shifts)',
    note: 'Vrindavan’s revered Thakur Ji shrine; shared e-rickshaws run continuously outside the gate.',
  },
  {
    id: 'radha-vallabh',
    name: 'Shri Radha Vallabh Lal Mandir',
    category: 'historic',
    categoryLabel: 'Historic Temple',
    distance: '1.8 km',
    travelTime: '8 mins',
    mode: 'E-rickshaw + short inner-lane walk',
    timings: 'Morning & evening darshan shifts',
    note: 'Centuries-old heritage temple known for its devotion to Shri Radha Ji and Samaj Gayan.',
  },
  {
    id: 'nidhivan',
    name: 'Nidhivan Sacred Grove',
    category: 'historic',
    categoryLabel: 'Historic Temple',
    distance: '2.0 km',
    travelTime: '10 mins',
    mode: 'E-rickshaw via Banke Bihari lane',
    timings: 'Daytime only (closes before sunset)',
    note: 'Quiet tulsi grove closely linked with Swami Haridas Ji and nightly divine pastime traditions.',
  },
  {
    id: 'radha-raman',
    name: 'Shri Radha Raman Mandir',
    category: 'historic',
    categoryLabel: 'Historic Temple',
    distance: '2.1 km',
    travelTime: '10 mins',
    mode: 'E-rickshaw',
    timings: 'Morning & evening darshan shifts',
    note: 'Self-manifested deity shrine established by Gopala Bhatta Goswami in the 16th century.',
  },
  {
    id: 'keshi-ghat',
    name: 'Keshi Ghat & Yamuna Aarti',
    category: 'historic',
    categoryLabel: 'Historic Temple',
    distance: '2.5 km',
    travelTime: '10–15 mins',
    mode: 'E-rickshaw',
    timings: 'Open all day; sunset Yamuna Aarti',
    note: 'Sandstone steps descending to the Yamuna River, especially serene at sunrise and evening aarti.',
  },
  {
    id: 'vrindavan-station',
    name: 'Vrindavan Railway Station',
    category: 'transit',
    categoryLabel: 'Transit Hub',
    distance: '2.5 km',
    travelTime: '10 mins',
    mode: 'E-rickshaw or auto',
    timings: 'Local rail connection to Mathura',
    note: 'Nearest railway halt serving local trains from Mathura Junction.',
  },
  {
    id: 'mathura-junction',
    name: 'Mathura Junction',
    category: 'transit',
    categoryLabel: 'Transit Hub',
    distance: '12 km',
    travelTime: '25–35 mins',
    mode: 'Auto, cab, or shared tempo',
    timings: '24/7 mainline rail hub',
    note: 'Primary national rail junction connecting Delhi, Agra, Mumbai, Jaipur, and Kolkata.',
  },
]

export const REVIEW_THEMES = [
  {
    label: 'Location & Temple Access',
    summary: 'Guests consistently appreciate the Raman Reti address — walkable to ISKCON Temple and a short e-rickshaw ride to Prem Mandir and Banke Bihari Ji Mandir.',
  },
  {
    label: 'Peaceful Pilgrim Atmosphere',
    summary: 'Families and senior devotees highlight the calm inner courtyards, spacious corridors, traditional dharamshala simplicity, and pure vegetarian dining.',
  },
  {
    label: 'Practical Stay Tips',
    summary: 'Repeat visitors advise registering directly at the counter, carrying original photo ID for every adult, and bringing your own brass padlock for extra room latch security.',
  },
] as const

export const FAQS = [
  {
    question: 'Does Fogla Ashram accept online booking or UPI advance payment?',
    answer: 'No. Shri Fogla Ashram does not collect advance room fees through UPI links, QR codes, or third-party payment portals. Cybercrime advisories warn pilgrims against clone websites and sponsored ads impersonating Vrindavan ashrams. Room registration and donations are settled strictly in person at the reception counter upon arrival.',
  },
  {
    question: 'What identity documents are mandatory at check-in?',
    answer: 'Every adult guest checking in must carry an original physical Government-issued photo ID — Aadhaar Card, Voter ID, Passport, or Driving License. Digital photos alone may not be accepted at the registration counter.',
  },
  {
    question: 'What are the standard check-in and check-out timings?',
    answer: 'Standard check-in starts at 12:00 Noon and check-out is by 11:00 AM. Early arrivals are accommodated whenever rooms are ready, and a temporary luggage cloakroom is available while waiting or after check-out.',
  },
  {
    question: 'How do room tariffs work and why are prices not charged here?',
    answer: 'Tariffs are kept nominal and vary by room category (Non-AC, Double AC, Triple AC, Four-Bed Family) and festival seasons such as Holi, Janmashtami, Radhashtami, and Shravan. Confirm the prevailing daily donation/tariff directly at the reception desk.',
  },
  {
    question: 'What are the timings of Shri Krishna Satvik Bhojanalaya?',
    answer: 'Morning tea and jalpan are served from 7:00 AM to 8:30 AM, afternoon satvik lunch from 11:30 AM to 1:30 PM, and evening satvik dinner from 7:30 PM to 9:00 PM. All food is pure vegetarian Vaishnava prasad cooked in desi ghee without onion or garlic. Nominal meal tokens are issued at the desk prior to seva hours.',
  },
  {
    question: 'Should we carry our own lock and key for the room?',
    answer: 'Yes. Several repeat pilgrims recommend carrying a personal brass padlock and keys for the room door latch, as is customary across many traditional North Indian dharamshalas.',
  },
  {
    question: 'Is parking available for pilgrim cars and how do we reach major temples?',
    answer: 'Yes, courtyard parking is available inside the residential campus subject to festival-day capacity. E-rickshaws wait regularly outside the peacock iron gate on Raman Reti Marg for quick trips to Banke Bihari Ji Mandir (5–10 mins), Prem Mandir (5 mins), and Keshi Ghat (10–15 mins), while ISKCON Temple is an easy 8–10 minute walk.',
  },
] as const
