import { ArrowUpRight, Briefcase, Car, Check, Crown, Map, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RENTAL_SERVICES, SITE_CONFIG } from '../config/site';
import { useBooking } from '../context/BookingContext';

const SERVICE_ICONS: Record<string, typeof Plane> = {
  'airport-transfer': Plane,
  'self-drive-city': Car,
  'wedding-vip': Crown,
  'heritage-pilgrimage': Map,
};

const SERVICE_HIGHLIGHTS: Record<string, string[]> = {
  'airport-transfer': [
    'Pickup & drop aligned with flight arrival/departure schedules',
    'Choice of compact sedans, 7-seater MUVs, or executive chauffeur sedans',
    'Transparent point-to-point or full-day tariff options',
  ],
  'self-drive-city': [
    'Flexible daily, weekly, and monthly self-drive packages',
    'Well-maintained hatchbacks, compact SUVs, and 7-seaters',
    'Clear included km/day and like-for-like fuel policy',
  ],
  'wedding-vip': [
    'Executive sedans & premium SUVs with dedicated uniformed chauffeur',
    'Coordinated multi-vehicle fleet options for guest logistics',
    'Direct confirmation with clear event schedule planning',
  ],
  'heritage-pilgrimage': [
    'Custom 1-to-5 day regional itineraries and outstation circuits',
    'Spacious 6- and 7-seater MUVs for comfortable family group travel',
    'Route-experienced drivers familiar with local temple & hill routes',
  ],
};

export function ServicesPage() {
  const { setQuery, openEnquiry } = useBooking();

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111317] border border-[#D6B46C]/30 text-xs text-[#E8D5A3] mb-4">
            <Briefcase className="w-3.5 h-3.5 text-[#D6B46C]" />
            <span>Tailored Mobility Offerings</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F2ED] tracking-tight">
            Rental Services
          </h1>
          <p className="text-[#9A9FA8] mt-4 text-sm sm:text-base leading-relaxed">
            Whether you need an independent self-drive hatchback, a spacious 7-seater MUV for
            family tours, or a chauffeur-driven luxury sedan, every service follows transparent
            tariffs and direct team confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {RENTAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Car;
            const bullets = SERVICE_HIGHLIGHTS[service.id] ?? [];
            return (
              <article
                key={service.id}
                className="rounded-2xl bg-[#111317] border border-[#262A33] hover:border-[#D6B46C]/45 p-7 flex flex-col transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#D6B46C]/10 border border-[#D6B46C]/30 flex items-center justify-center text-[#D6B46C]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#191C22] text-[#E8D5A3] border border-[#262A33]">
                    {service.tag}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-semibold text-[#F4F2ED] mb-3">
                  {service.title}
                </h2>
                <p className="text-sm text-[#9A9FA8] leading-relaxed mb-6">{service.description}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#9A9FA8]">
                      <Check className="w-4 h-4 text-[#D6B46C] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-5 border-t border-[#262A33]">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery((prev) => ({ ...prev, rentalType: service.rentalType }));
                      openEnquiry(null, `Service enquiry: ${service.title}`);
                    }}
                    className="h-10 px-5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Enquire for This Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    to="/fleet"
                    onClick={() =>
                      setQuery((prev) => ({ ...prev, rentalType: service.rentalType }))
                    }
                    className="h-10 px-4 rounded-xl bg-[#191C22] hover:bg-[#232730] border border-[#262A33] text-[#F4F2ED] text-xs font-medium inline-flex items-center transition-colors"
                  >
                    Browse Matching Vehicles
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Policy summary bar */}
        <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 sm:p-8 grid md:grid-cols-3 gap-6 text-xs text-[#9A9FA8] leading-relaxed">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-2">
              Fuel &amp; Mileage
            </h3>
            <p>{SITE_CONFIG.policies.fuelPolicy}</p>
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-2">
              Kilometre Allowance
            </h3>
            <p>{SITE_CONFIG.policies.mileageNote}</p>
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-2">
              Eligibility &amp; Deposit
            </h3>
            <p>{SITE_CONFIG.policies.eligibilityNote}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
