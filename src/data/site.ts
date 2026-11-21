// Every clinic detail the site prints lives here. Components read from this file only.
// Sources: the clinic's current Facebook page (phone, email, address) and the old site
// bonifaciodental.com (mobile / Viber / WhatsApp numbers, history, dentists, health cards).
//
// TO FILL IN before launch (search for "REPLACE"):
//   1. url        the production domain (used for the canonical URL and share tags)
//   2. hoursNote  the real clinic hours, once the clinic confirms them

const address = {
  unit: 'Unit 1A',
  building: 'BDC Bldg.',
  street: 'Teodoro St.',
  village: 'Sta. Maria Village I',
  district: 'Balibago',
  city: 'Angeles City',
  postalCode: '2009',
  region: 'Pampanga',
  country: 'PH',
};

export const site = {
  name: 'Bonifacio Dental Center',
  shortName: 'BDC',
  tagline: 'Stand out with your Amazing Smile!',
  promise: 'Dental treatments you desire. Quality and expertise you deserve.',
  since: 1997,
  description:
    'Bonifacio Dental Center in Balibago, Angeles City: amazing smiles since 1997. Implants, braces, root canal, crowns and bridges, veneers, whitening, dentures and oral surgery, with our own in-house dental lab. Call (045) 892 6591.',

  url: 'https://REPLACE-WITH-YOUR-DOMAIN.com',

  address,
  phone: {
    display: '(045) 892 6591',
    tel: '+63458926591',
  },
  mobile: {
    display: '0908 860 7268',
    tel: '+639088607268',
  },
  viber: {
    display: '0991 562 2547',
    tel: '+639915622547',
    whatsapp: 'https://wa.me/639915622547',
  },
  email: 'bonifacio.dental@yahoo.com',

  facebookUrl: 'https://www.facebook.com/110402719046820',
  messengerUrl: 'https://m.me/110402719046820',
  mapsUrl:
    'https://www.google.com/maps/place/BONIFACIO+DENTAL+CENTER+-+Angeles+City,+Pampanga+Dentist/@15.1664371,120.5848136,18z',
  geo: { lat: 15.1664371, lng: 120.5848136 },

  // Where every Book Now button goes: the booking card at the foot of each page.
  bookingUrl: '#book',

  hoursNote: 'Call or message us for clinic hours',

  areasServed: ['Angeles City', 'Clark', 'Mabalacat', 'San Fernando', 'Magalang', 'Porac', 'Tarlac', 'Bulacan', 'Metro Manila'],
} as const;

// The three pages of the site, in nav order.
export const pages = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/dentists/', label: 'Our Dentists' },
] as const;
