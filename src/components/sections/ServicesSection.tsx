import { Car, Crown, Map, Plane, ArrowUpRight } from 'lucide-react';
import { RENTAL_SERVICES } from '../../config/site';
import { useBooking } from '../../context/BookingContext';

const SERVICE_ICONS: Record<string, typeof Plane> = {
  'airport-transfer': Plane,
  'self-drive-city': Car,
  'wedding-vip': Crown,
  'heritage-pilgrimage': Map,
};

export function ServicesSection() {
  const { setQuery, openEnquiry } = useBooking();

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#0B0C0F] border-t border-[#262A33]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
            Rental Services
          </h2>
          <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base leading-relaxed">
            Tailored mobility options for local city travel, airport transfers, family celebrations,
            and multi-day outstation circuits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {RENTAL_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Car;
            return (
              <div
                key={service.id}
                className="group rounded-2xl bg-[#111317] border border-[#262A33] hover:border-[#D6B46C]/45 p-6 flex flex-col transition-colors"
              >
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#D6B46C]/10 border border-[#D6B46C]/30 flex items-center justify-center text-[#D6B46C]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#191C22] text-[#E8D5A3] border border-[#262A33]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#F4F2ED] mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[#9A9FA8] leading-relaxed mb-6 flex-1">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setQuery((prev) => ({ ...prev, rentalType: service.rentalType }));
                    openEnquiry(null, `Service enquiry: ${service.title}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6B46C] hover:text-[#F0D79A] transition-colors mt-auto"
                >
                  <span>Enquire for {service.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
