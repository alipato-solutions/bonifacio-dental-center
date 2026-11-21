// Dentists, credentials, health cards and patient words, restated from bonifaciodental.com.
import type { ImageMetadata } from 'astro';
import drAlfie from '../assets/images/doctors/dr-alfie-bonifacio.jpg';
import drMichelle from '../assets/images/doctors/dr-michelle-bonifacio.jpg';

export interface Dentist {
  id: string;
  name: string;
  short: string;
  title: string;
  photo: ImageMetadata;
  focus: string[];
  roles: string[];
  education: { year: string; text: string }[];
  memberships: string[];
}

export const dentists: Dentist[] = [
  {
    id: 'dr-alfie',
    name: 'Dr. Joseph Alfie T. Bonifacio, DDM',
    short: 'Dr. Alfie Bonifacio',
    title: 'Implantology, Orthodontics & Oral Surgery',
    photo: drAlfie,
    focus: ['Dentistry', 'Implantology', 'Orthodontics', 'Oral Surgery'],
    roles: [
      'Consultant and visiting oral surgeon, Angeles University Foundation Hospital',
      'Former professor and clinical instructor, University of the East College of Dentistry, Manila',
    ],
    education: [
      { year: '1996', text: 'Doctor of Dental Medicine, University of the East College of Dentistry' },
      { year: '1999', text: 'Post-graduate in Implantology, College of Oral Implantology of the Philippines' },
      { year: '1999', text: 'Post-graduate in Orthodontics, Asian Center for Research and Special Studies' },
      { year: '2012–17', text: 'Implant courses with ITI-Straumann, Osstem, Leader Italia, CMI Neobiotech, Dio, Seoul University and Harvard ITI week' },
    ],
    memberships: [
      'International Team for Implantology (Switzerland)',
      'International Association of Orthodontics (USA)',
      'Philippine Academy of Implant Dentistry',
      'Philippine Academy of Aesthetic Dentistry',
      'Philippine Dental Association',
      'Metro Angeles Dental Society',
    ],
  },
  {
    id: 'dr-michelle',
    name: 'Dr. Michelle M. Bonifacio, DDM',
    short: 'Dr. Michelle Bonifacio',
    title: 'Cosmetic, Restorative & Endodontics',
    photo: drMichelle,
    focus: ['Dentistry', 'Cosmetic & Restorative', 'Endodontics'],
    roles: [
      'Key opinion leader and professional consultant, Dentsply Sirona Philippines',
      'Visiting dental surgeon and consultant, Angeles University Foundation Hospital',
      'Dentsply Maillefer certified trainer, ProTaper rotary endodontics',
    ],
    education: [
      { year: '1997', text: 'Doctor of Dental Medicine, University of the East' },
      { year: '2005', text: 'Advanced Course in Endodontics, University of the East' },
      { year: '2011', text: 'Comprehensive Restorative and Esthetic Dentistry, University of the Philippines' },
      { year: '2014', text: 'Advanced Implant Surgery, Leader Italia; CMI Implant System, Korea University' },
      { year: '—', text: 'Invisalign accreditation program' },
    ],
    memberships: [
      'Endodontic Society of the Philippines',
      'Philippine Academy of Esthetic Dentistry',
      'Philippine Prosthodontic Society',
      'Philippine Dental Association',
      'Metro Angeles Dental Society',
    ],
  },
];

export const accreditations = [
  { short: 'ITI', name: 'International Team for Implantology, Switzerland' },
  { short: 'IAO', name: 'International Association of Orthodontics' },
  { short: 'CRED', name: 'UP Comprehensive Restorative & Esthetic Dentistry' },
  { short: 'PAED', name: 'Philippine Academy of Esthetic Dentistry' },
  { short: 'ESP', name: 'Endodontic Society of the Philippines' },
  { short: 'PPS', name: 'Philippine Prosthodontic Society' },
  { short: 'PCOI', name: 'Philippine College of Oral Implantologists' },
  { short: 'DOH', name: 'Department of Health, Philippines' },
  { short: 'FDA', name: 'Food and Drug Administration' },
];

export const healthCards = [
  'Medicard Philippines',
  'Health Partners Dental Access',
  'Intellicare / Avega',
  'Clark Development Corporation',
];

export const testimonials = [
  {
    quote:
      'Treatment was excellent and very professional. The price is very good and certainly much cheaper than Australia, where even the level of dental treatment is rivalled.',
    name: 'Rod',
    from: 'Wentworth, NSW, Australia',
  },
  {
    quote:
      "I had dental treatment with Dr. Michelle Bonifacio and I'm satisfied with her work, and the price was very reasonable! I would recommend Bonifacio Dental to my friends and family!",
    name: 'Pressy',
    from: 'USA',
  },
];
