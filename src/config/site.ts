import { ServiceOffering } from '../types/rental';

export interface SiteConfig {
  isDemoMode: boolean;
  /** Optional path to a Draco-compressed .glb showroom vehicle (e.g. '/models/hero-car.glb') */
  heroModelUrl?: string;
  brand: {
    name: string;
    tagline: string;
    shortMark: string;
    demoNote: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code for wa.me links
    email: string;
    addressLine1: string;
    addressLine2: string;
    landmark: string;
    hours: string;
    isPlaceholder: boolean;
  };
  locations: {
    pickupPoints: string[];
    returnPoints: string[];
  };
  policies: {
    fuelPolicy: string;
    mileageNote: string;
    depositNote: string;
    cancellationNote: string;
    eligibilityNote: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  isDemoMode: true,
  heroModelUrl: undefined,
  brand: {
    name: 'AURELIA DRIVE',
    tagline: 'Executive & Self-Drive Mobility',
    shortMark: 'AD',
    demoNote: 'Client Approval Demo · Configurable Brand, Fleet & Rates',
  },
  contact: {
    phoneDisplay: '+91 00000 00000 (Demo Placeholder)',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000',
    email: 'reservations@client-domain-placeholder.com',
    addressLine1: '[Client Office / Hub Street Address — Placeholder]',
    addressLine2: '[City, State & Postal Code — Pending Client Details]',
    landmark: '[Nearest Airport / Railway Landmark Placeholder]',
    hours: 'Mon – Sun: 7:00 AM – 9:00 PM · 24/7 Trip Support',
    isPlaceholder: true,
  },
  locations: {
    pickupPoints: [
      'Main City Hub (Demo)',
      'International Airport Terminal',
      'Central Railway Station',
      'Doorstep Delivery (City Limits)',
    ],
    returnPoints: [
      'Same as Pickup Location',
      'Main City Hub (Demo)',
      'International Airport Terminal',
      'Central Railway Station',
      'Outstation Intercity Drop (On Enquiry)',
    ],
  },
  policies: {
    fuelPolicy:
      'Fuel is excluded from the base daily tariff. Self-drive vehicles follow a transparent like-for-like handover fuel level policy.',
    mileageNote:
      'Daily plans include a standard kilometre allowance (typically 300 km/day for standard fleet, 200 km/day for luxury tier), with clear per-km extra rates.',
    depositNote:
      'Refundable security deposit terms depend on vehicle tier and rental mode. Exact deposit details are shared prior to confirmation.',
    cancellationNote:
      'Flexible cancellation policies apply up to 24 hours prior to scheduled pickup, confirmed directly by our reservations desk.',
    eligibilityNote:
      'Valid original driving licence, government-issued photo ID (Aadhaar / Passport), and minimum driver age criteria apply for self-drive rentals.',
  },
};

export const RENTAL_SERVICES: ServiceOffering[] = [
  {
    id: 'airport-transfer',
    title: 'Airport Pickup & Drop',
    tag: 'Chauffeur / Self-Drive',
    description:
      'Punctual arrivals and departures at the airport terminal with flight-aligned scheduling and direct luggage assistance.',
    rentalType: 'Airport & Outstation',
  },
  {
    id: 'self-drive-city',
    title: 'Flexible Self-Drive Hire',
    tag: 'Daily · Weekly · Monthly',
    description:
      'Well-maintained hatchbacks, sedans, and SUVs for independent city commutes, family visits, and weekend getaways.',
    rentalType: 'Self-Drive',
  },
  {
    id: 'wedding-vip',
    title: 'Wedding & Executive Chauffeur',
    tag: 'Signature Luxury',
    description:
      'Prestige sedans and spacious 7-seater SUVs paired with uniformed chauffeurs for weddings, VIP guests, and corporate roadshows.',
    rentalType: 'Chauffeur-Driven',
  },
  {
    id: 'heritage-pilgrimage',
    title: 'Custom Heritage & Outstation Tours',
    tag: 'Multi-Day Packages',
    description:
      'Tailored 1-to-5 day itineraries across regional heritage circuits, hill stations, and intercity corridors with experienced local drivers.',
    rentalType: 'Airport & Outstation',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Upfront Tariff Transparency',
    description:
      'Clear daily rates, included kilometre allowances, and explicit extra-km charges before you enquire—never hidden surprises.',
  },
  {
    title: 'Inspected & Sanitised Fleet',
    description:
      'Every vehicle undergoes multi-point mechanical checks, interior detailing, and safety inspection prior to handover.',
  },
  {
    title: 'Self-Drive or Chauffeur Choice',
    description:
      'Drive on your own schedule or travel effortlessly with a vetted, route-experienced local chauffeur.',
  },
  {
    title: 'Direct Concierge Confirmation',
    description:
      'No automated guesswork—our reservations team verifies real-time fleet readiness and confirms every trip personally.',
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Set Route & Schedule',
    description:
      'Choose your pickup & return locations, dates, times, and preferred rental mode (Self-Drive or Chauffeur).',
  },
  {
    step: '02',
    title: 'Select Your Vehicle',
    description:
      'Compare seating, transmission, included km/day, and indicative rates across Budget, Premium, and Luxury tiers.',
  },
  {
    step: '03',
    title: 'Send Trip Enquiry',
    description:
      'Submit your pre-filled itinerary via the enquiry form or directly on WhatsApp—no payment required upfront.',
  },
  {
    step: '04',
    title: 'Verification & Handover',
    description:
      'Our team confirms exact vehicle availability, completes quick ID/licence verification, and coordinates handover.',
  },
];
