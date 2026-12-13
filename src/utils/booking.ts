import { SITE_CONFIG } from '../config/site';
import { BookingQuery, Vehicle } from '../types/rental';

export function getDefaultDates() {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const dayAfter = new Date(now);
  dayAfter.setDate(now.getDate() + 2);

  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return {
    pickupDate: fmt(tomorrow),
    returnDate: fmt(dayAfter),
    pickupTime: '09:00',
    returnTime: '09:00',
  };
}

export function calculateTripDuration(query: BookingQuery): {
  hours: number;
  billableDays: number;
  label: string;
  isValid: boolean;
} {
  if (!query.pickupDate || !query.returnDate) {
    return { hours: 24, billableDays: 1, label: '1 Day (24 hrs)', isValid: true };
  }
  const start = new Date(`${query.pickupDate}T${query.pickupTime || '09:00'}`);
  const end = new Date(`${query.returnDate}T${query.returnTime || '09:00'}`);
  const diffMs = end.getTime() - start.getTime();

  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return { hours: 0, billableDays: 1, label: 'Select valid return time', isValid: false };
  }

  const totalHours = Math.max(1, Math.round(diffMs / (1000 * 60 * 60)));
  const days = Math.floor(totalHours / 24);
  const remHours = totalHours % 24;
  const billableDays = Math.max(1, Math.ceil(totalHours / 24));

  const parts: string[] = [];
  if (days > 0) parts.push(`${days} Day${days > 1 ? 's' : ''}`);
  if (remHours > 0) parts.push(`${remHours} Hr${remHours > 1 ? 's' : ''}`);

  return {
    hours: totalHours,
    billableDays,
    label: parts.join(', ') || '1 Day',
    isValid: true,
  };
}

export function formatCurrencyINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppEnquiryUrl(params: {
  vehicle?: Vehicle | null;
  query: BookingQuery;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}): string {
  const { vehicle, query, customerName, customerPhone, notes } = params;
  const duration = calculateTripDuration(query);

  const lines = [
    `Hello ${SITE_CONFIG.brand.name} Team,`,
    '',
    'I would like to enquire about a car rental:',
    vehicle
      ? `• Vehicle: ${vehicle.name} (${vehicle.bodyType}, ${vehicle.transmission}, ${vehicle.seats} Seats)`
      : `• Category Preference: ${query.category === 'all' ? 'Any Category' : query.category.toUpperCase()}`,
    `• Rental Type: ${query.rentalType === 'all' ? 'Flexible (Self-Drive / Chauffeur)' : query.rentalType}`,
    `• Pickup: ${query.pickupLocation} on ${query.pickupDate} at ${query.pickupTime}`,
    `• Return: ${query.returnLocation} on ${query.returnDate} at ${query.returnTime}`,
    duration.isValid ? `• Duration: ${duration.label}` : '',
    vehicle
      ? `• Sample Reference Tariff: ${formatCurrencyINR(vehicle.dailyRate)}/day (${vehicle.includedKmPerDay} km/day, extra ₹${vehicle.extraKmRate}/km)`
      : '',
    customerName ? `• Name: ${customerName}` : '',
    customerPhone ? `• Phone: ${customerPhone}` : '',
    notes ? `• Notes: ${notes}` : '',
    '',
    'Please share availability and final quote.',
  ].filter(Boolean);

  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
