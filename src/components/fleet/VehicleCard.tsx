import { Link } from 'react-router-dom';
import { ArrowUpRight, Fuel, Gauge, MessageSquare, Settings2, Users } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { Vehicle } from '../../types/rental';
import { formatCurrencyINR } from '../../utils/booking';
import { VehicleStudioImage } from './VehicleStudioImage';

interface VehicleCardProps {
  vehicle: Vehicle;
}

const CATEGORY_BADGE: Record<Vehicle['category'], string> = {
  budget: 'Budget Friendly',
  premium: 'Premium',
  luxury: 'Luxury',
};

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const { openEnquiry } = useBooking();

  return (
    <article className="group rounded-2xl bg-[#111317] border border-[#262A33] hover:border-[#D6B46C]/50 transition-all duration-300 overflow-hidden flex flex-col">
      {/* Vehicle Studio Visual */}
      <Link
        to={`/fleet/${vehicle.slug}`}
        className="relative h-52 bg-[#0B0C0F] overflow-hidden block"
      >
        <VehicleStudioImage
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full p-5"
          imgClassName="group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#07080A]/85 text-[#E8D5A3] border border-[#D6B46C]/35 backdrop-blur">
          {CATEGORY_BADGE[vehicle.category]}
        </span>

        <div className="absolute top-3.5 right-3.5 z-20 px-3 py-1 rounded-full bg-[#07080A]/90 border border-[#262A33] backdrop-blur text-right">
          <span className="text-sm font-semibold text-[#D6B46C] tabular-nums">
            {formatCurrencyINR(vehicle.dailyRate)}
          </span>
          <span className="text-[11px] text-[#9A9FA8]"> / day</span>
        </div>
      </Link>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <Link
            to={`/fleet/${vehicle.slug}`}
            className="font-display text-lg font-semibold text-[#F4F2ED] group-hover:text-[#E8D5A3] transition-colors"
          >
            {vehicle.name}
          </Link>
          <p className="text-xs text-[#9A9FA8] mt-0.5">{vehicle.bodyType}</p>
        </div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 py-3.5 border-y border-[#262A33]/80 text-xs text-[#9A9FA8] mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-[#D6B46C] shrink-0" />
            <span>{vehicle.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings2 className="w-3.5 h-3.5 text-[#D6B46C] shrink-0" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="w-3.5 h-3.5 text-[#D6B46C] shrink-0" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="w-3.5 h-3.5 text-[#D6B46C] shrink-0" />
            <span className="tabular-nums">
              {vehicle.includedKmPerDay} km/day · +{formatCurrencyINR(vehicle.extraKmRate)}/km
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-2.5">
          <Link
            to={`/fleet/${vehicle.slug}`}
            className="h-10 rounded-xl bg-[#191C22] hover:bg-[#232730] border border-[#262A33] text-[#F4F2ED] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D6B46C]" />
          </Link>
          <button
            type="button"
            onClick={() => openEnquiry(vehicle)}
            className="h-10 rounded-xl bg-[#D6B46C]/15 hover:bg-[#D6B46C] border border-[#D6B46C]/40 text-[#E8D5A3] hover:text-[#07080A] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </article>
  );
}
