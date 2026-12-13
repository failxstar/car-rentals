import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { FLEET_VEHICLES } from '../../data/fleet';
import { BodyType, VehicleCategory } from '../../types/rental';
import { VehicleCard } from './VehicleCard';

const CATEGORY_TABS: { value: 'all' | VehicleCategory; label: string }[] = [
  { value: 'all', label: 'All Tiers' },
  { value: 'budget', label: 'Budget Friendly' },
  { value: 'premium', label: 'Premium SUV & MUV' },
  { value: 'luxury', label: 'Luxury Sedan' },
];

const BODY_FILTERS: ('All' | BodyType)[] = [
  'All',
  'Hatchback',
  'Sedan',
  'Compact SUV',
  'MUV',
  'SUV',
  'Luxury Sedan',
];

export function FeaturedFleetSection() {
  const { query, setQuery } = useBooking();
  const [bodyFilter, setBodyFilter] = useState<'All' | BodyType>('All');

  const filteredVehicles = useMemo(() => {
    return FLEET_VEHICLES.filter((v) => {
      if (query.category !== 'all' && v.category !== query.category) return false;
      if (query.rentalType !== 'all' && !v.rentalTypes.includes(query.rentalType)) return false;
      if (bodyFilter !== 'All' && v.bodyType !== bodyFilter) return false;
      return true;
    });
  }, [query.category, query.rentalType, bodyFilter]);

  const displayedVehicles = filteredVehicles.slice(0, 6);

  return (
    <section id="fleet" className="py-20 sm:py-24 bg-[#07080A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
              Featured Vehicle Fleet
            </h2>
            <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base leading-relaxed">
              Structured across Budget, Premium, and Luxury tiers with transparent daily kilometre
              allowances and extra-kilometre tariffs.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111317] border border-[#262A33] text-xs text-[#9A9FA8] self-start lg:self-auto">
            <Info className="w-4 h-4 text-[#D6B46C] shrink-0" />
            <span>
              Configurable sample vehicles &amp; indicative tariffs pending final client rate card.
            </span>
          </div>
        </div>

        {/* Category & Body Type Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#262A33]">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = query.category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setQuery((prev) => ({ ...prev, category: tab.value }))}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#D6B46C] text-[#07080A] font-semibold'
                      : 'bg-[#111317] text-[#9A9FA8] hover:text-[#F4F2ED] border border-[#262A33]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {BODY_FILTERS.map((body) => {
              const active = bodyFilter === body;
              return (
                <button
                  key={body}
                  type="button"
                  onClick={() => setBodyFilter(body)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                    active
                      ? 'bg-[#191C22] text-[#E8D5A3] border border-[#D6B46C]/50 font-medium'
                      : 'text-[#9A9FA8] hover:text-[#F4F2ED] bg-transparent border border-transparent'
                  }`}
                >
                  {body}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fleet Grid */}
        {displayedVehicles.length === 0 ? (
          <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-10 text-center">
            <p className="text-[#F4F2ED] font-medium mb-2">
              No sample vehicles match that exact filter combination.
            </p>
            <p className="text-sm text-[#9A9FA8] mb-5">
              Reset the category or rental type filter to view the full configurable fleet.
            </p>
            <button
              type="button"
              onClick={() => {
                setBodyFilter('All');
                setQuery((prev) => ({ ...prev, category: 'all', rentalType: 'all' }));
              }}
              className="px-5 py-2.5 rounded-xl bg-[#D6B46C] text-[#07080A] text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}

        {/* View All CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#262A33]/60">
          <p className="text-xs sm:text-sm text-[#9A9FA8]">
            Showing <span className="text-[#F4F2ED] font-medium">{displayedVehicles.length}</span>{' '}
            of <span className="text-[#F4F2ED] font-medium">{filteredVehicles.length}</span>{' '}
            matching vehicles ({FLEET_VEHICLES.length} total in sample fleet).
          </p>
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111317] hover:bg-[#191C22] border border-[#D6B46C]/40 text-[#E8D5A3] text-sm font-medium transition-colors"
          >
            <span>Explore Full Vehicle Catalogue</span>
            <ArrowRight className="w-4 h-4 text-[#D6B46C]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
