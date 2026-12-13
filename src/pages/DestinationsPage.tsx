import { useState } from 'react';
import { Compass, MapPin, MessageSquare } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { POPULAR_DESTINATIONS } from '../data/destinations';
import { DestinationItem } from '../types/rental';

const CATEGORIES: ('All' | DestinationItem['category'])[] = [
  'All',
  'Heritage & Pilgrimage',
  'Hill Station & Scenic',
  'Intercity Corridor',
];

export function DestinationsPage() {
  const { openEnquiry, setQuery } = useBooking();
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | DestinationItem['category']>('All');

  const items =
    selectedCategory === 'All'
      ? POPULAR_DESTINATIONS
      : POPULAR_DESTINATIONS.filter((d) => d.category === selectedCategory);

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111317] border border-[#D6B46C]/30 text-xs text-[#E8D5A3] mb-4">
              <Compass className="w-3.5 h-3.5 text-[#D6B46C]" />
              <span>Configurable Regional &amp; Outstation Corridors</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F2ED] tracking-tight">
              Popular Travel Destinations
            </h1>
            <p className="text-[#9A9FA8] mt-4 text-sm sm:text-base leading-relaxed">
              Sample local circuits, scenic hill routes, and intercity corridors prepared for
              custom self-drive or chauffeur-driven itineraries.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#D6B46C] text-[#07080A] font-semibold'
                    : 'bg-[#111317] text-[#9A9FA8] hover:text-[#F4F2ED] border border-[#262A33]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((dest) => (
            <article
              key={dest.id}
              className="group rounded-2xl bg-[#111317] border border-[#262A33] hover:border-[#D6B46C]/45 overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative h-48 bg-[#191C22] overflow-hidden">
                {dest.image ? (
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#191C22] to-[#0B0C0F]">
                    <Compass className="w-10 h-10 text-[#D6B46C]/50" />
                  </div>
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(17,19,23,0.95) 0%, rgba(17,19,23,0.2) 60%, transparent 100%)',
                  }}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#07080A]/80 text-[#E8D5A3] border border-[#D6B46C]/30 backdrop-blur">
                  {dest.category}
                </span>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#E8D5A3]">
                  <span className="font-medium truncate">{dest.highlight}</span>
                  <span className="text-[#9A9FA8] shrink-0">{dest.distanceLabel}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h2 className="font-display text-lg font-semibold text-[#F4F2ED] mb-1">
                  {dest.name}
                </h2>
                <p className="text-xs text-[#9A9FA8] flex items-center gap-1.5 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#D6B46C] shrink-0" />
                  <span>{dest.region}</span>
                </p>
                <p className="text-sm text-[#9A9FA8] leading-relaxed mb-5 flex-1">
                  {dest.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setQuery((prev) => ({ ...prev, rentalType: 'Airport & Outstation' }));
                    openEnquiry(null, `Destination route enquiry: ${dest.name}`);
                  }}
                  className="w-full h-10 rounded-xl bg-[#191C22] hover:bg-[#D6B46C] border border-[#262A33] hover:border-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Enquire for This Route</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
