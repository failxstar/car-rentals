import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useBooking } from '../../context/BookingContext';
import { RentalType, VehicleCategory } from '../../types/rental';
import { calculateTripDuration } from '../../utils/booking';

const TIME_OPTIONS = [
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

function formatTime12h(t: string) {
  const [hStr, mStr] = t.split(':');
  const h = parseInt(hStr, 10);
  const period = h >= 12 ? 'PM' : 'AM';
  const hr12 = h % 12 === 0 ? 12 : h % 12;
  return `${hr12}:${mStr} ${period}`;
}

interface BookingSearchPanelProps {
  /** On homepage, scroll to #fleet after applying filters; on /fleet, stays on page */
  mode?: 'homepage' | 'catalogue';
  onSearchApplied?: () => void;
}

export function BookingSearchPanel({
  mode = 'homepage',
  onSearchApplied,
}: BookingSearchPanelProps) {
  const { query, setQuery } = useBooking();
  const navigate = useNavigate();
  const duration = calculateTripDuration(query);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchApplied) {
      onSearchApplied();
      return;
    }
    if (mode === 'homepage') {
      navigate('/fleet');
    }
  };

  return (
    <div
      id="booking-search"
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-16"
    >
      <div className="surface-glass rounded-2xl border border-[#262A33] shadow-[0_24px_64px_rgba(0,0,0,0.75)] p-5 sm:p-7">
        {/* Top bar: Rental type quick tabs & live trip duration */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-[#262A33]">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'Self-Drive', 'Chauffeur-Driven', 'Airport & Outstation'] as const).map(
              (type) => {
                const active = query.rentalType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setQuery((prev) => ({ ...prev, rentalType: type }))}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#D6B46C] text-[#07080A] font-semibold'
                        : 'bg-[#191C22] text-[#9A9FA8] hover:text-[#F4F2ED] border border-[#262A33]'
                    }`}
                  >
                    {type === 'all' ? 'All Rental Modes' : type}
                  </button>
                );
              }
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
                duration.isValid
                  ? 'bg-[#191C22] border-[#D6B46C]/35 text-[#E8D5A3]'
                  : 'bg-red-950/50 border-red-500/40 text-red-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-[#D6B46C]" />
              <span className="tabular-nums font-medium">Duration: {duration.label}</span>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Locations & Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D6B46C]" />
                Pickup Location
              </span>
              <select
                value={query.pickupLocation}
                onChange={(e) =>
                  setQuery((prev) => ({ ...prev, pickupLocation: e.target.value }))
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                {SITE_CONFIG.locations.pickupPoints.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D6B46C]" />
                Return Location
              </span>
              <select
                value={query.returnLocation}
                onChange={(e) =>
                  setQuery((prev) => ({ ...prev, returnLocation: e.target.value }))
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                {SITE_CONFIG.locations.returnPoints.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D6B46C]" />
                Vehicle Category
              </span>
              <select
                value={query.category}
                onChange={(e) =>
                  setQuery((prev) => ({
                    ...prev,
                    category: e.target.value as 'all' | VehicleCategory,
                  }))
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                <option value="all">All Categories</option>
                <option value="budget">Budget Friendly (Hatchback / Sedan / Compact)</option>
                <option value="premium">Premium Fleet (SUV &amp; 7-Seater MUV)</option>
                <option value="luxury">Luxury Executive (Chauffeur Sedan)</option>
              </select>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D6B46C]" />
                Rental Type
              </span>
              <select
                value={query.rentalType}
                onChange={(e) =>
                  setQuery((prev) => ({
                    ...prev,
                    rentalType: e.target.value as 'all' | RentalType,
                  }))
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                <option value="all">Any Rental Type</option>
                <option value="Self-Drive">Self-Drive</option>
                <option value="Chauffeur-Driven">Chauffeur-Driven</option>
                <option value="Airport & Outstation">Airport &amp; Outstation</option>
              </select>
            </label>
          </div>

          {/* Row 2: Dates, Times & Action */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D6B46C]" />
                Pickup Date
              </span>
              <input
                type="date"
                value={query.pickupDate}
                onChange={(e) => setQuery((prev) => ({ ...prev, pickupDate: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED] [color-scheme:dark]"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D6B46C]" />
                Pickup Time
              </span>
              <select
                value={query.pickupTime}
                onChange={(e) => setQuery((prev) => ({ ...prev, pickupTime: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {formatTime12h(t)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#D6B46C]" />
                Return Date
              </span>
              <input
                type="date"
                min={query.pickupDate}
                value={query.returnDate}
                onChange={(e) => setQuery((prev) => ({ ...prev, returnDate: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED] [color-scheme:dark]"
              />
            </label>

            <label className="block">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9A9FA8] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D6B46C]" />
                Return Time
              </span>
              <select
                value={query.returnTime}
                onChange={(e) => setQuery((prev) => ({ ...prev, returnTime: e.target.value }))}
                className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {formatTime12h(t)}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="w-full h-11 px-5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Filter Matching Fleet</span>
            </button>
          </div>
        </form>

        <p className="mt-4 text-xs text-[#9A9FA8] flex flex-wrap items-center justify-between gap-2">
          <span>
            Enquiry-first workflow: no fake live availability or automatic confirmation. Our desk
            confirms fleet readiness directly.
          </span>
          {mode === 'homepage' && (
            <button
              type="button"
              onClick={() => navigate('/fleet')}
              className="text-[#D6B46C] hover:text-[#F0D79A] font-medium transition-colors"
            >
              Open Full Catalogue Page
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
