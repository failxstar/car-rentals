import { FaqItem } from '../types/rental';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pricing-structure',
    category: 'Tariff & Mileage',
    question: 'How are daily rental rates and extra kilometres calculated?',
    answer:
      'Each vehicle displays an indicative 24-hour base tariff along with its included daily kilometre allowance (300 km/day on standard hatchbacks, sedans, MUVs, and SUVs; 200 km/day on the luxury tier in this sample fleet). Distance beyond the daily allowance is billed transparently at the vehicle’s listed extra-km rate. Final quotes are confirmed by our desk based on your exact route and dates.',
  },
  {
    id: 'fuel-tolls',
    category: 'Tariff & Mileage',
    question: 'Are fuel, tolls, and interstate permits included?',
    answer:
      'Fuel is not included in the base rental tariff—self-drive vehicles follow a like-for-like fuel level policy at handover and return. FASTag tolls, parking charges, and applicable interstate permits are borne by the customer at actuals.',
  },
  {
    id: 'self-drive-vs-chauffeur',
    category: 'Rental Modes',
    question: 'Can I choose between Self-Drive and Chauffeur-Driven rentals?',
    answer:
      'Yes. Most vehicles in the fleet can be requested as self-drive or chauffeur-driven (luxury tier vehicles such as the BMW 520d are chauffeur-driven). Select your preferred Rental Type in the booking search panel before submitting your enquiry.',
  },
  {
    id: 'documents',
    category: 'Eligibility & Documents',
    question: 'What documents are required for a self-drive rental?',
    answer:
      'Renters must present a valid original driving licence, a government-issued photo ID (Aadhaar Card or Passport), and meet minimum age requirements (21+ years). A refundable security deposit may apply depending on vehicle category and trip profile.',
  },
  {
    id: 'booking-confirmation',
    category: 'Booking Process',
    question: 'Does submitting a search or enquiry automatically confirm my car?',
    answer:
      'No. To ensure accurate fleet allocation and prevent double-bookings, enquiries are reviewed directly by our reservations team. Once you submit your trip details via the enquiry form or WhatsApp, our team verifies vehicle readiness and confirms your reservation.',
  },
  {
    id: 'long-term-airport',
    category: 'Special Services',
    question: 'Do you support airport pickups and weekly or monthly rentals?',
    answer:
      'Yes. Airport pickups/drops, custom multi-day heritage tours, wedding chauffeur packages, and discounted weekly or monthly plans for corporate travellers and visiting NRIs can all be requested through the enquiry flow.',
  },
];
