import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Info,
  Maximize2,
  MessageCircle,
  MessageSquare,
  Settings2,
  Users,
  X,
} from 'lucide-react';
import { VehicleCard } from '../components/fleet/VehicleCard';
import { VehicleStudioImage } from '../components/fleet/VehicleStudioImage';
import { SITE_CONFIG } from '../config/site';
import { useBooking } from '../context/BookingContext';
import { FLEET_VEHICLES } from '../data/fleet';
import {
  buildWhatsAppEnquiryUrl,
  calculateTripDuration,
  formatCurrencyINR,
} from '../utils/booking';

export function VehicleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const vehicle = FLEET_VEHICLES.find((v) => v.slug === slug);
  const { query, openEnquiry } = useBooking();

  const [activeIdx, setActiveIdx] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Set<string>>(() => new Set());
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setFailedUrls(new Set());
    setLightboxOpen(false);
    window.scrollTo(0, 0);
  }, [slug]);

  const rawGallery = useMemo(() => {
    if (!vehicle) return [];
    return vehicle.gallery.length > 0
      ? vehicle.gallery
      : [{ url: vehicle.image, label: 'Exterior' }];
  }, [vehicle]);

  // Filter out external gallery angles that failed to load offline (always keep local primary photo)
  const gallery = useMemo(() => {
    if (!vehicle) return [];
    const filtered = rawGallery.filter(
      (item, idx) => idx === 0 || !failedUrls.has(item.url)
    );
    return filtered.length > 0 ? filtered : [{ url: vehicle.image, label: 'Exterior' }];
  }, [rawGallery, failedUrls, vehicle]);

  const safeIdx = Math.min(activeIdx, Math.max(0, gallery.length - 1));

  const handleMarkFailed = useCallback((url: string) => {
    setFailedUrls((prev) => {
      if (prev.has(url)) return prev;
      const next = new Set(prev);
      next.add(url);
      return next;
    });
  }, []);

  const goPrev = useCallback(() => {
    if (gallery.length <= 1) return;
    setActiveIdx((i) => (i - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  const goNext = useCallback(() => {
    if (gallery.length <= 1) return;
    setActiveIdx((i) => (i + 1) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, goPrev, goNext]);

  if (!vehicle) {
    return (
      <main className="pt-32 pb-24 px-4 text-center min-h-screen bg-[#07080A]">
        <h1 className="font-display text-3xl font-semibold text-[#F4F2ED] mb-3">
          Vehicle Not Found
        </h1>
        <p className="text-sm text-[#9A9FA8] mb-6">
          The requested sample vehicle listing could not be located.
        </p>
        <Link
          to="/fleet"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D6B46C] text-[#07080A] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Vehicle Catalogue</span>
        </Link>
      </main>
    );
  }

  const currentItem = gallery[safeIdx] || { url: vehicle.image, label: 'Exterior' };
  const duration = calculateTripDuration(query);
  const baseEstimate = duration.isValid ? vehicle.dailyRate * duration.billableDays : vehicle.dailyRate;
  const whatsappUrl = buildWhatsAppEnquiryUrl({ vehicle, query });

  const relatedVehicles = FLEET_VEHICLES.filter(
    (v) => v.id !== vehicle.id && v.category === vehicle.category
  ).slice(0, 3);

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/fleet"
            className="inline-flex items-center gap-2 text-sm text-[#9A9FA8] hover:text-[#D6B46C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Vehicle Catalogue</span>
          </Link>

          <span className="text-xs px-3 py-1.5 rounded-full bg-[#111317] border border-[#262A33] text-[#9A9FA8]">
            Sample Listing · Enquiry Confirmation Only
          </span>
        </div>

        {/* Main Detail Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Gallery Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div className="group relative h-72 sm:h-[420px] rounded-2xl bg-[#111317] border border-[#262A33] overflow-hidden">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen vehicle gallery"
                className="w-full h-full block cursor-zoom-in"
              >
                <VehicleStudioImage
                  src={currentItem.url}
                  fallbackSrc={vehicle.image}
                  alt={`${vehicle.name} — ${currentItem.label}`}
                  loading="eager"
                  onLoadFailed={() => {
                    if (currentItem.url !== vehicle.image) {
                      handleMarkFailed(currentItem.url);
                    }
                  }}
                  className="w-full h-full p-6 sm:p-8"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#07080A]/80 hover:bg-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] border border-[#262A33] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={goNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#07080A]/80 hover:bg-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] border border-[#262A33] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 left-4 z-20 px-3 py-1 rounded-full bg-[#07080A]/80 border border-[#262A33] text-xs text-[#E8D5A3]">
                {currentItem.label}
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom vehicle photo"
                className="absolute bottom-3 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07080A]/80 hover:bg-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] border border-[#262A33] text-xs font-medium transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Thumbnails (automatically omits failed external images) */}
            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {gallery.map((item, idx) => (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`shrink-0 w-24 h-16 rounded-xl overflow-hidden border transition-all bg-[#111317] p-1.5 ${
                      idx === safeIdx
                        ? 'border-[#D6B46C] ring-1 ring-[#D6B46C]/40'
                        : 'border-[#262A33] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.label}
                      onError={() => handleMarkFailed(item.url)}
                      className="w-full h-full object-contain rounded"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Specs, Tariff & Enquiry Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs px-3 py-1 rounded-full bg-[#D6B46C]/15 text-[#E8D5A3] border border-[#D6B46C]/30 mb-3">
                {vehicle.category.toUpperCase()} TIER · {vehicle.bodyType}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
                {vehicle.name}
              </h1>
              <p className="text-sm text-[#9A9FA8] mt-1">
                Supported Modes: {vehicle.rentalTypes.join(' · ')}
              </p>
            </div>

            {/* Price & Mileage Box */}
            <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-5 space-y-4">
              <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#262A33]">
                <div>
                  <span className="text-xs text-[#9A9FA8] block">Sample Daily Tariff</span>
                  <span className="font-display text-3xl font-semibold text-[#D6B46C] tabular-nums">
                    {formatCurrencyINR(vehicle.dailyRate)}
                  </span>
                  <span className="text-sm text-[#9A9FA8]"> / 24 hrs</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#9A9FA8] block">Extra Kilometre</span>
                  <span className="text-base font-semibold text-[#F4F2ED] tabular-nums">
                    {formatCurrencyINR(vehicle.extraKmRate)} / km
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2.5 text-[#F4F2ED]">
                  <Users className="w-4 h-4 text-[#D6B46C]" />
                  <span>{vehicle.seats} Seats</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F4F2ED]">
                  <Settings2 className="w-4 h-4 text-[#D6B46C]" />
                  <span>{vehicle.transmission}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F4F2ED]">
                  <Fuel className="w-4 h-4 text-[#D6B46C]" />
                  <span>{vehicle.fuelType}</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F4F2ED]">
                  <Gauge className="w-4 h-4 text-[#D6B46C]" />
                  <span>{vehicle.includedKmPerDay} km/day</span>
                </div>
                <div className="col-span-2 flex items-center gap-2.5 text-[#9A9FA8] text-xs pt-1">
                  <Briefcase className="w-4 h-4 text-[#D6B46C]" />
                  <span>Luggage Capacity: {vehicle.luggageCapacity}</span>
                </div>
              </div>
            </div>

            {/* Trip Summary Estimate based on BookingContext */}
            <div className="rounded-2xl bg-[#111317] border border-[#D6B46C]/30 p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#9A9FA8]">
                <span>Selected Trip Window ({duration.label})</span>
                <span className="text-[#E8D5A3] font-medium">
                  {duration.billableDays} Billable Day{duration.billableDays > 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#F4F2ED] font-medium">
                  Indicative Base Tariff Estimate
                </span>
                <span className="font-display text-xl font-semibold text-[#D6B46C] tabular-nums">
                  {formatCurrencyINR(baseEstimate)}
                </span>
              </div>
              <p className="text-[11px] text-[#9A9FA8] flex items-start gap-1.5 pt-1">
                <Info className="w-3.5 h-3.5 text-[#D6B46C] shrink-0 mt-0.5" />
                <span>
                  Excludes fuel, tolls &amp; extra km beyond{' '}
                  {vehicle.includedKmPerDay * duration.billableDays} km. Final quote &amp;
                  availability are confirmed directly by our team.
                </span>
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              {vehicle.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 text-sm text-[#9A9FA8]">
                  <Check className="w-4 h-4 text-[#D6B46C] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Enquiry Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => openEnquiry(vehicle)}
                className="h-12 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Enquire About Vehicle</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            <p className="text-xs text-[#9A9FA8]">{SITE_CONFIG.policies.fuelPolicy}</p>
          </div>
        </div>

        {/* Related Vehicles */}
        {relatedVehicles.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#262A33]">
            <h2 className="font-display text-2xl font-semibold text-[#F4F2ED] mb-6">
              Similar Vehicles in This Tier
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedVehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicle.name} photo gallery`}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h2 className="font-display text-lg font-semibold text-[#F4F2ED]">
                  {vehicle.name}
                </h2>
                <p className="text-xs text-[#9A9FA8]">
                  {currentItem.label} · {safeIdx + 1} / {gallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen gallery"
                className="p-2 rounded-xl bg-[#111317] border border-[#262A33] text-[#F4F2ED] hover:border-[#D6B46C] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image */}
            <div
              className="flex-1 relative flex items-center justify-center p-6 sm:p-12 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              {gallery.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={goPrev}
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#111317] hover:bg-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] border border-[#262A33] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <VehicleStudioImage
                src={currentItem.url}
                fallbackSrc={vehicle.image}
                alt={`${vehicle.name} — ${currentItem.label}`}
                loading="eager"
                className="w-full max-w-4xl h-full max-h-[70vh] rounded-2xl p-6 sm:p-10"
              />

              {gallery.length > 1 && (
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={goNext}
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#111317] hover:bg-[#D6B46C] text-[#F4F2ED] hover:text-[#07080A] border border-[#262A33] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Thumbnail Strip */}
            {gallery.length > 1 && (
              <div
                className="flex items-center justify-center gap-3 px-4 pb-6 overflow-x-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {gallery.map((item, idx) => (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`shrink-0 w-24 h-16 rounded-xl overflow-hidden border transition-all bg-[#111317] p-1.5 ${
                      idx === safeIdx
                        ? 'border-[#D6B46C] scale-105'
                        : 'border-[#262A33] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.label}
                      className="w-full h-full object-contain rounded"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
