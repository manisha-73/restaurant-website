export const restaurant = {
  name: 'Goldener Leone',
  tagline: 'Bavarian craft. Italian soul.',
  whatsapp: '4989123456789',
  phoneDisplay: '+49 89 1234 56789',
  email: 'tavola@goldenerleone.de',
  address: 'Maximilianstraße 17, 80539 München',
  mapsQuery: 'Maximilianstraße 17, 80539 München',
  instagram: 'goldenerleone',
  hours: [
    { days: 'Tue – Thu', time: '17:30 – 23:00' },
    { days: 'Fri – Sat', time: '17:30 – 00:30' },
    { days: 'Sunday', time: '12:00 – 22:00' },
    { days: 'Monday', time: 'Closed' },
  ],
}

export function whatsappLink(message: string) {
  return `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`
}

export const galleryDishes = [
  { name: 'Wiener Schnitzel', image: '/images/schnitzel.png' },
  { name: 'Tagliatelle al Tartufo', image: '/images/tagliatelle.png' },
  { name: 'Osso Buco Milanese', image: '/images/ossobuco.png' },
  { name: 'Burrata & Brezel', image: '/images/burrata.png' },
  { name: 'Schwarzwald Tiramisu', image: '/images/tiramisu.png' },
  { name: 'Ravioli di Brasato', image: '/images/ravioli.png' },
  { name: 'Pizza Speck & Scamorza', image: '/images/pizza.png' },
  { name: 'The Cellar', image: '/images/wine.png' },
]

export const reviews = [
  {
    name: 'Katharina M.',
    source: 'Google',
    rating: 5,
    text: 'The truffle tagliatelle was the best pasta I have eaten outside of Piemonte — and the schnitzel was perfect. Service felt effortless.',
  },
  {
    name: 'Luca B.',
    source: 'TripAdvisor',
    rating: 5,
    text: 'A rare place where two cuisines genuinely talk to each other. The Black Forest tiramisu should be illegal.',
  },
  {
    name: 'Sophie R.',
    source: 'Google',
    rating: 5,
    text: 'Moody, golden, intimate. We celebrated our anniversary here and the sommelière found us a Barolo we still talk about.',
  },
  {
    name: 'Daniel K.',
    source: 'OpenTable',
    rating: 4,
    text: 'Gorgeous room, impeccable osso buco. Book ahead on weekends — it fills up fast for good reason.',
  },
]
