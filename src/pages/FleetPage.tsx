import { useMemo, useState } from 'react';
import { Info, RotateCcw } from 'lucide-react';
import { BookingSearchPanel } from '../components/booking/BookingSearchPanel';
import { VehicleCard } from '../components/fleet/VehicleCard';
import { useBooking } from '../context/BookingContext';
import { FLEET_VEHICLES } from '../data/fleet';
import { BodyType, TransmissionType } from '../types/rental';

const BODY_TYPES: ('All' | BodyType)[] = [
  'All',
  'Hatchback',
  'Sedan',
  'Compact SUV',
  'MUV',
  'SUV',
  'Luxury Sedan',
];

export function FleetPage() {
  const { query, setQuery } = useBooking();
  const [bodyFilter, setBodyFilter] = useState<'All' | BodyType>('All');
  const [transmissionFilter, setTransmissionFilter] = useState<'All' | TransmissionType>('All');
  const [seatFilter, setSeatFilter] = useState<'all' | '5' | '6+'>('all');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc'>('price-asc');

  const filtered = useMemo(() => {
    return FLEET_VEHICLES.filter((v) => {
      if (query.category !== 'all' && v.category !== query.category) return false;
      if (query.rentalType !== 'all' && !v.rentalTypes.includes(query.rentalType)) return false;
      if (bodyFilter !== 'All' && v.bodyType !== bodyFilter) return false;
      if (transmissionFilter !== 'All' && v.transmission !== transmissionFilter) return false;
      if (seatFilter === '5' && v.seats > 5) return false;
      if (seatFilter === '6+' && v.seats < 6) return false;
      return true;
    }).sort((a, b) => (sortBy === 'price-asc' ? a.dailyRate - b.dailyRate : b.dailyRate - a.dailyRate));
  }, [query.category, query.rentalType, bodyFilter, transmissionFilter, seatFilter, sortBy]);

  const resetAll = () => {
    setBodyFilter('All');
    setTransmissionFilter('All');
    setSeatFilter('all');
    setQuery((prev) => ({ ...prev, category: 'all', rentalType: 'all' }));
  };

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F2ED] tracking-tight">
              Vehicle Catalogue
            </h1>
            <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base max-w-2xl">
              Compare seating, transmission, fuel type, daily mileage allowances, and extra-km
              tariffs across our configurable sample fleet.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111317] border border-[#262A33] text-xs text-[#9A9FA8] self-start">
            <Info className="w-4 h-4 text-[#D6B46C] shrink-0" />
            <span>Sample reference listings · Availability confirmed on enquiry</span>
          </div>
        </div>
      </div>

      {/* Booking Search Bar synced with catalogue */}
      <div className="mb-12">
        <BookingSearchPanel mode="catalogue" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Granular Filters */}
        <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-5 mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {BODY_TYPES.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBodyFilter(b)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    bodyFilter === b
                      ? 'bg-[#D6B46C] text-[#07080A] font-semibold'
                      : 'bg-[#191C22] text-[#9A9FA8] hover:text-[#F4F2ED] border border-[#262A33]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs text-[#9A9FA8] hover:text-[#D6B46C] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#262A33]">
            <label className="block">
              <span className="text-[11px] text-[#9A9FA8] block mb-1">Transmission</span>
              <select
                value={transmissionFilter}
                onChange={(e) =>
                  setTransmissionFilter(e.target.value as 'All' | TransmissionType)
                }
                className="w-full h-10 px-3 rounded-xl bg-[#07080A] border border-[#262A33] text-xs text-[#F4F2ED]"
              >
                <option value="All">All Transmissions</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] text-[#9A9FA8] block mb-1">Seating Capacity</span>
              <select
                value={seatFilter}
                onChange={(e) => setSeatFilter(e.target.value as 'all' | '5' | '6+')}
                className="w-full h-10 px-3 rounded-xl bg-[#07080A] border border-[#262A33] text-xs text-[#F4F2ED]"
              >
                <option value="all">Any Seating (4–7 Seats)</option>
                <option value="5">Compact &amp; Sedan (4–5 Seats)</option>
                <option value="6+">Family MUV &amp; SUV (6–7 Seats)</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] text-[#9A9FA8] block mb-1">Sort Order</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'price-asc' | 'price-desc')}
                className="w-full h-10 px-3 rounded-xl bg-[#07080A] border border-[#262A33] text-xs text-[#F4F2ED]"
              >
                <option value="price-asc">Daily Rate: Low to High</option>
                <option value="price-desc">Daily Rate: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        <p className="text-xs text-[#9A9FA8] mb-5">
          Showing <span className="text-[#F4F2ED] font-medium">{filtered.length}</span> vehicle
          {filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-12 text-center">
            <p className="text-[#F4F2ED] font-medium mb-2">No matching vehicles found.</p>
            <p className="text-sm text-[#9A9FA8] mb-5">
              Adjust your category, transmission, or seating filters.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="px-5 py-2.5 rounded-xl bg-[#D6B46C] text-[#07080A] text-sm font-semibold"
            >
              Show All Vehicles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
