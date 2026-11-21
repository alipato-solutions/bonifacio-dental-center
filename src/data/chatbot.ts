// Smart clinic assistant knowledge & intent matcher.
// Reads strictly from the clinic's verified data in site.ts and services.json — never invents prices,
// opening hours, or credentials.

import { site } from './site';
import servicesData from './services.json';
import { healthCards, dentists } from './clinic';

export interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
  icon?: 'phone' | 'messenger' | 'directions' | 'calendar' | 'mail' | 'arrow';
  service?: string;
}

export interface ChatReply {
  paragraphs: string[];
  actions?: ChatAction[];
  suggestions: string[];
}

interface ServiceMatcher {
  name: string;
  keywords: string[];
  caseNote?: string;
}

const serviceMatchers: ServiceMatcher[] = [
  { name: 'Check-up & consultation', keywords: ['consult', 'consultation', 'checkup', 'check-up', 'check up', 'exam', 'patingin', 'magpacheck'] },
  { name: 'Cleaning, scaling & polishing', keywords: ['cleaning', 'clean', 'prophylaxis', 'scaling', 'polish', 'tartar', 'plaque', 'linis', 'palinis'] },
  { name: 'Sealants, fluoride & mouth guards', keywords: ['sealant', 'fluoride', 'mouth guard', 'mouthguard', 'kids', 'children'] },
  { name: 'Fillings, inlays & onlays', keywords: ['filling', 'fillings', 'pasta', 'cavity', 'cavities', 'decay', 'inlay', 'onlay', 'amalgam', 'butas'] },
  { name: 'Root canal treatment', keywords: ['root canal', 'rct', 'endodontic', 'nerve', 'infected'] },
  { name: 'Crowns & bridges', keywords: ['crown', 'crowns', 'bridge', 'bridges', 'jacket', 'cap', 'zirconia', 'porcelain crown'] },
  { name: 'Tooth extraction', keywords: ['extraction', 'extract', 'pull', 'bunot', 'pabunot', 'remove tooth'] },
  { name: 'Wisdom tooth removal', keywords: ['wisdom', 'impacted', 'third molar', 'oral surgery', 'surgery'] },
  { name: 'Braces', keywords: ['brace', 'braces', 'ortho', 'orthodontic', 'crooked', 'straighten', 'brackets', 'retainer', 'invisalign'] },
  { name: 'Dental implants', keywords: ['implant', 'implants', 'missing tooth', 'titanium'] },
  { name: 'Dentures & removable plates', keywords: ['denture', 'dentures', 'pustiso', 'false teeth', 'plate', 'flexible'] },
  { name: 'Porcelain veneers', keywords: ['veneer', 'veneers', 'chipped', 'gap', 'gaps', 'makeover', 'cosmetic'] },
  { name: 'Teeth whitening', keywords: ['whiten', 'whitening', 'zoom', 'bleach', 'stain', 'stains', 'yellow teeth', 'paputi'] },
];

export const initialSuggestions = [
  'What services do you offer?',
  'Where is the clinic located?',
  'How do I book a visit?',
  'Who are your dentists?',
  'Which HMO cards do you accept?',
];

const defaultBookingActions: ChatAction[] = [
  { label: 'Message on Messenger', href: site.messengerUrl, external: true, icon: 'messenger' },
  { label: `Call ${site.phone.display}`, href: `tel:${site.phone.tel}`, icon: 'phone' },
];

export const welcomeMessage: ChatReply = {
  paragraphs: [
    `Hi! Welcome to ${site.name} in Balibago, Angeles City.`,
    'Ask me about our dental services, our dentists, the health cards we accept, or how to book a visit.',
  ],
  actions: [
    { label: 'Book a visit', href: '#book', icon: 'calendar' },
    { label: `Call ${site.phone.display}`, href: `tel:${site.phone.tel}`, icon: 'phone' },
  ],
  suggestions: initialSuggestions,
};

function includesAny(text: string, terms: string[]): boolean {
  return terms.some((term) => {
    if (term.includes(' ')) return text.includes(term);
    const regex = new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    return regex.test(text);
  });
}

export function getBotReply(rawInput: string): ChatReply {
  const q = rawInput.trim().toLowerCase();

  // 1. Greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|magandang umaga|magandang hapon|kumusta|musta)[!.,?\s]*$/i.test(q)) {
    return {
      paragraphs: [
        `Hello! How can we help with your smile today at ${site.name}?`,
        'You can ask about specific treatments (like cleaning, implants, braces, root canal, veneers or dentures), our Angeles City address, or how to book.',
      ],
      actions: defaultBookingActions,
      suggestions: ['What services do you offer?', 'Where is the clinic located?', 'How do I book a visit?'],
    };
  }

  // 2. Thank you / closing
  if (/^(thanks|thank you|salamat|maraming salamat|ty|thx)[!.,?\s]*$/i.test(q)) {
    return {
      paragraphs: [
        `You're very welcome! We look forward to seeing you at ${site.name}, ${site.address.unit}, ${site.address.building}, ${site.address.street}, ${site.address.district}.`,
      ],
      actions: defaultBookingActions,
      suggestions: ['Where is the clinic located?', 'How do I book a visit?', 'What services do you offer?'],
    };
  }

  const matchedServices = serviceMatchers.filter((m) => includesAny(q, m.keywords));

  const asksPrice = includesAny(q, [
    'price', 'prices', 'cost', 'costs', 'rate', 'rates', 'fee', 'fees', 'how much',
    'magkano', 'presyo', 'bayad', 'budget', 'affordable', 'cheap', 'downpayment', 'down payment', 'installment', 'promo', 'package',
  ]);

  const asksLocation = includesAny(q, [
    'where', 'location', 'located', 'address', 'direction', 'directions', 'map', 'balibago',
    'teodoro', 'clark', 'airport', 'landmark', 'parking', 'angeles', 'saan', 'hotel', 'tourism', 'abroad',
  ]);

  const asksHours = includesAny(q, [
    'hour', 'hours', 'open', 'close', 'closed', 'closing', 'opening', 'schedule', 'time',
    'sunday', 'saturday', 'weekend', 'today', 'tomorrow', 'bukas', 'sarado', 'oras', 'what time',
  ]);

  const asksBooking = includesAny(q, [
    'book', 'booking', 'appointment', 'schedule a', 'walk-in', 'walk in', 'walkin',
    'reserve', 'contact', 'phone', 'number', 'call', 'messenger', 'email', 'message', 'viber', 'whatsapp', 'pa-appointment',
  ]);

  const asksPainOrUrgent = includesAny(q, [
    'pain', 'hurt', 'hurts', 'toothache', 'ache', 'aching', 'swollen', 'swelling', 'bleeding',
    'broken', 'cracked', 'emergency', 'urgent', 'sakit', 'ngilo', 'maga', 'masakit',
  ]);

  const asksSmilesOrReviews = includesAny(q, [
    'review', 'reviews', 'testimonial', 'testimonials', 'feedback', 'patients', 'photo', 'photos',
  ]);

  const asksHmo = includesAny(q, ['hmo', 'insurance', 'health card', 'healthcard', 'medicard', 'intellicare', 'avega', 'card', 'cdc', 'philhealth']);

  const asksDentists = includesAny(q, ['dentist', 'dentists', 'doctor', 'doctors', 'dr', 'alfie', 'michelle', 'bonifacio', 'who', 'specialist', 'credentials', 'experience']);

  const asksAllServices = includesAny(q, [
    'service', 'services', 'offer', 'treatment', 'treatments', 'procedure', 'procedures', 'what do you do', 'unsay',
  ]);

  // 2b. Health cards / HMO
  if (asksHmo) {
    return {
      paragraphs: [
        `We accept these health cards: ${healthCards.join(', ')}.`,
        `Bring your card to your visit and we'll check what your plan covers before we start. For any other HMO, call ${site.phone.display} to ask.`,
      ],
      actions: [{ label: 'See Health Cards', href: '/services/#health-cards', icon: 'arrow' }, ...defaultBookingActions],
      suggestions: ['What services do you offer?', 'How do I book a visit?', 'Who are your dentists?'],
    };
  }

  // 2c. The dentists
  if (asksDentists && !matchedServices.length) {
    return {
      paragraphs: [
        ...dentists.map((d) => `${d.name}: ${d.focus.join(', ')}.`),
        `Both have practised in Angeles City since ${site.since} and are visiting consultants at Angeles University Foundation Hospital.`,
      ],
      actions: [{ label: 'Meet Our Dentists', href: '/dentists/', icon: 'arrow' }, ...defaultBookingActions],
      suggestions: ['Tell me about implants', 'Tell me about braces', 'How do I book a visit?'],
    };
  }

  // 3. Urgent / Toothache
  if (asksPainOrUrgent) {
    return {
      paragraphs: [
        'We are sorry to hear your tooth is bothering you. Depending on what we find during a check-up, we can treat decay or damage with fillings, root canal treatment, crowns, or an extraction when a tooth cannot be saved.',
        `Please call us directly at ${site.phone.display} or send us a message on Messenger so our team can assist you as soon as possible.`,
      ],
      actions: [
        { label: `Call ${site.phone.display}`, href: `tel:${site.phone.tel}`, icon: 'phone' },
        { label: 'Message on Messenger', href: site.messengerUrl, external: true, icon: 'messenger' },
      ],
      suggestions: ['Where is the clinic located?', 'Tell me about root canal treatment', 'Tell me about tooth extraction'],
    };
  }

  // 4. Specific service(s) matched (with optional price note if they asked "how much is...")
  if (matchedServices.length > 0) {
    const paragraphs: string[] = [];
    const actions: ChatAction[] = [];

    for (const match of matchedServices.slice(0, 3)) {
      const serviceInfo = servicesData.services.find((s) => s.name === match.name);
      if (serviceInfo) {
        paragraphs.push(`${serviceInfo.name}: ${serviceInfo.description}`);
      }
      if (match.caseNote) {
        paragraphs.push(match.caseNote);
      }
    }

    if (asksPrice) {
      paragraphs.push(
        `Because treatment depends on your teeth's condition (such as how many teeth are involved or what restoration is needed), we don't list fixed prices online. Send us a quick message on Messenger or call ${site.phone.display} and tell us what you need!`,
      );
    } else {
      paragraphs.push(
        `Ready to have our team take a look? Message us on Messenger or call ${site.phone.display} to book your visit.`,
      );
    }

    actions.push({
      label: `Book ${matchedServices[0].name}`,
      href: '#book',
      icon: 'calendar',
      service: matchedServices[0].name,
    });
    actions.push(...defaultBookingActions);
    actions.push({ label: 'View All Services', href: '/services/', icon: 'arrow' });

    return {
      paragraphs,
      actions,
      suggestions: [
        'How do I book a visit?',
        'Where is the clinic located?',
        'What other services do you offer?',
      ],
    };
  }

  // 5. Price / Rates / HMO without a specific service
  if (asksPrice) {
    return {
      paragraphs: [
        'Every smile is different, so treatment costs depend on a quick look at your teeth and which procedure is right for you.',
        `Send us a message on Facebook Messenger with the treatment you have in mind, or call ${site.phone.display} — our team will gladly guide you.`,
      ],
      actions: defaultBookingActions,
      suggestions: ['What services do you offer?', 'Which HMO cards do you accept?', 'Tell me about implants'],
    };
  }

  // 6. Location & Directions (with optional hours if asked together)
  if (asksLocation) {
    const paragraphs = [
      `You can find ${site.name} at ${site.address.unit}, ${site.address.building}, ${site.address.street}, ${site.address.village}, ${site.address.district}, ${site.address.city} ${site.address.postalCode}.`,
    ];
    if (asksHours) {
      paragraphs.push(`${site.hoursNote} — just reach out on Messenger or call ${site.phone.display} to confirm a time that suits you.`);
    } else {
      paragraphs.push('We are in Sta. Maria Village I, Balibago, about 15 minutes from Clark International Airport and close to SM City Clark. Visiting from abroad? Our staff can help with hotel and transfer arrangements.');
    }
    return {
      paragraphs,
      actions: [
        { label: 'Get Directions', href: site.mapsUrl, external: true, icon: 'directions' },
        { label: `Call ${site.phone.display}`, href: `tel:${site.phone.tel}`, icon: 'phone' },
      ],
      suggestions: ['What are your clinic hours?', 'How do I book a visit?', 'What services do you offer?'],
    };
  }

  // 7. Clinic Hours
  if (asksHours) {
    return {
      paragraphs: [
        `${site.hoursNote}. Send us a quick message on Messenger or call ${site.phone.display} with the day and time you'd like to drop by, and our team will confirm right away.`,
      ],
      actions: defaultBookingActions,
      suggestions: ['Where is the clinic located?', 'How do I book a visit?', 'What services do you offer?'],
    };
  }

  // 8. Booking / Contact
  if (asksBooking) {
    return {
      paragraphs: [
        'Booking a visit is quick! Fill in the appointment form at the bottom of this page with the treatment you need and your preferred day, or reach out directly via Messenger, Viber or phone.',
        `Landline: ${site.phone.display} · Mobile: ${site.mobile.display} · Viber/WhatsApp: ${site.viber.display} · Email: ${site.email}`,
      ],
      actions: [
        { label: 'Fill Appointment Form', href: '#book', icon: 'calendar' },
        { label: 'Message on Messenger', href: site.messengerUrl, external: true, icon: 'messenger' },
        { label: `Call ${site.phone.display}`, href: `tel:${site.phone.tel}`, icon: 'phone' },
      ],
      suggestions: ['Where is the clinic located?', 'What services do you offer?', 'What are your clinic hours?'],
    };
  }

  // 9. Before & After / Reviews
  if (asksSmilesOrReviews) {
    return {
      paragraphs: [
        `Patients come to us from all over Pampanga and from as far as Australia and the USA. One wrote that treatment was "excellent and very professional", at a price much lower than at home.`,
        'You can read what they said, and see some of their smiles, on our home page.',
      ],
      actions: [{ label: 'Read Patient Stories', href: '/#smiles', icon: 'arrow' }],
      suggestions: ['Who are your dentists?', 'How do I book a visit?', 'What services do you offer?'],
    };
  }

  // 10. All Services overview
  if (asksAllServices) {
    const allServiceNames = servicesData.services.map((s) => s.name).join(', ');
    return {
      paragraphs: [
        `We offer ${servicesData.services.length} dental services at ${site.name}: ${allServiceNames}.`,
        'Ask me about any specific service above to learn more, or open our Services page.',
      ],
      actions: [
        { label: 'Browse Services', href: '/services/', icon: 'arrow' },
        ...defaultBookingActions,
      ],
      suggestions: [
        'Tell me about implants',
        'Tell me about braces',
        'Tell me about teeth whitening',
        'How do I book a visit?',
      ],
    };
  }

  // 11. Fallback for anything outside our known facts
  return {
    paragraphs: [
      `I want to make sure I only give you accurate details from our clinic. For specific questions, please message our team on Messenger or call ${site.phone.display}.`,
      'You can also ask me about our dental services (like implants, braces, root canal, crowns, veneers or dentures), our dentists, our location in Balibago, or how to book a visit.',
    ],
    actions: defaultBookingActions,
    suggestions: initialSuggestions.slice(0, 4),
  };
}
