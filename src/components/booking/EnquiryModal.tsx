import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { VehicleStudioImage } from '../fleet/VehicleStudioImage';
import { Check, Copy, MessageCircle, Send, ShieldCheck, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useBooking } from '../../context/BookingContext';
import { RentalType } from '../../types/rental';
import {
  buildWhatsAppEnquiryUrl,
  calculateTripDuration,
  formatCurrencyINR,
} from '../../utils/booking';

export function EnquiryModal() {
  const { isEnquiryOpen, closeEnquiry, enquiryVehicle, query, setQuery, prefilledNote } =
    useBooking();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isEnquiryOpen) {
      setSubmitted(false);
      setCopied(false);
      setNotes(prefilledNote || '');
    }
  }, [isEnquiryOpen, prefilledNote, enquiryVehicle]);

  useEffect(() => {
    if (!isEnquiryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isEnquiryOpen, closeEnquiry]);

  const duration = calculateTripDuration(query);
  const estimatedBaseTotal =
    enquiryVehicle && duration.isValid ? enquiryVehicle.dailyRate * duration.billableDays : null;

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    vehicle: enquiryVehicle,
    query,
    customerName: name.trim() || undefined,
    customerPhone: phone.trim() || undefined,
    notes: notes.trim() || undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    const summaryText = [
      `${SITE_CONFIG.brand.name} — Trip Enquiry Summary (Demo)`,
      `Vehicle: ${enquiryVehicle ? enquiryVehicle.name : 'General Fleet Enquiry'}`,
      `Rental Mode: ${query.rentalType === 'all' ? 'Flexible' : query.rentalType}`,
      `Pickup: ${query.pickupLocation} (${query.pickupDate} ${query.pickupTime})`,
      `Return: ${query.returnLocation} (${query.returnDate} ${query.returnTime})`,
      `Duration: ${duration.label}`,
      `Customer: ${name} | ${phone}${email ? ` | ${email}` : ''}`,
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported in some contexts
    }
  };

  return (
    <AnimatePresence>
      {isEnquiryOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeEnquiry}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111317] border border-[#262A33] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#262A33] sticky top-0 bg-[#111317]/95 backdrop-blur z-10">
              <div>
                <h2
                  id="enquiry-modal-title"
                  className="font-display text-xl font-semibold text-[#F4F2ED]"
                >
                  {enquiryVehicle ? `Enquire: ${enquiryVehicle.name}` : 'Request a Vehicle Quote'}
                </h2>
                <p className="text-xs text-[#9A9FA8] mt-0.5">
                  Direct team confirmation · No online payment or automatic booking
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry dialog"
                className="p-2 rounded-lg text-[#9A9FA8] hover:text-[#F4F2ED] hover:bg-[#191C22] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Selected vehicle summary */}
              {enquiryVehicle && (
                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-[#0B0C0F] border border-[#262A33]">
                  <VehicleStudioImage
                    src={enquiryVehicle.image}
                    alt={enquiryVehicle.name}
                    className="w-40 h-24 rounded-lg shrink-0 p-2"
                    loading="eager"
                  />
                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <span className="text-sm font-semibold text-[#F4F2ED]">
                        {enquiryVehicle.name}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#D6B46C]/15 text-[#E8D5A3] border border-[#D6B46C]/30">
                        {enquiryVehicle.bodyType}
                      </span>
                    </div>
                    <p className="text-xs text-[#9A9FA8] mt-1">
                      {enquiryVehicle.seats} Seats · {enquiryVehicle.transmission} ·{' '}
                      {enquiryVehicle.fuelType} · {enquiryVehicle.includedKmPerDay} km/day
                    </p>
                    <p className="text-xs text-[#D6B46C] mt-1.5 tabular-nums">
                      Sample Tariff: {formatCurrencyINR(enquiryVehicle.dailyRate)}/day · Extra km{' '}
                      {formatCurrencyINR(enquiryVehicle.extraKmRate)}/km
                      {estimatedBaseTotal !== null && (
                        <span className="text-[#9A9FA8]">
                          {' '}
                          (Est. {duration.billableDays} day base:{' '}
                          {formatCurrencyINR(estimatedBaseTotal)})
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Editable trip parameters inside modal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <label className="block">
                  <span className="text-xs text-[#9A9FA8] block mb-1">Pickup Location</span>
                  <select
                    value={query.pickupLocation}
                    onChange={(e) =>
                      setQuery((prev) => ({ ...prev, pickupLocation: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-sm"
                  >
                    {SITE_CONFIG.locations.pickupPoints.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs text-[#9A9FA8] block mb-1">Return Location</span>
                  <select
                    value={query.returnLocation}
                    onChange={(e) =>
                      setQuery((prev) => ({ ...prev, returnLocation: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-sm"
                  >
                    {SITE_CONFIG.locations.returnPoints.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs text-[#9A9FA8] block mb-1">Pickup Date &amp; Time</span>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={query.pickupDate}
                      onChange={(e) =>
                        setQuery((prev) => ({ ...prev, pickupDate: e.target.value }))
                      }
                      className="flex-1 h-10 px-2.5 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-xs [color-scheme:dark]"
                    />
                    <input
                      type="time"
                      value={query.pickupTime}
                      onChange={(e) =>
                        setQuery((prev) => ({ ...prev, pickupTime: e.target.value }))
                      }
                      className="w-28 h-10 px-2.5 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-xs [color-scheme:dark]"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-xs text-[#9A9FA8] block mb-1">Return Date &amp; Time</span>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      min={query.pickupDate}
                      value={query.returnDate}
                      onChange={(e) =>
                        setQuery((prev) => ({ ...prev, returnDate: e.target.value }))
                      }
                      className="flex-1 h-10 px-2.5 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-xs [color-scheme:dark]"
                    />
                    <input
                      type="time"
                      value={query.returnTime}
                      onChange={(e) =>
                        setQuery((prev) => ({ ...prev, returnTime: e.target.value }))
                      }
                      className="w-28 h-10 px-2.5 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-xs [color-scheme:dark]"
                    />
                  </div>
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-xs text-[#9A9FA8] block mb-1">Rental Type</span>
                  <select
                    value={query.rentalType}
                    onChange={(e) =>
                      setQuery((prev) => ({
                        ...prev,
                        rentalType: e.target.value as 'all' | RentalType,
                      }))
                    }
                    className="w-full h-10 px-3 rounded-lg bg-[#0B0C0F] border border-[#262A33] text-[#F4F2ED] text-sm"
                  >
                    <option value="all">Flexible (Recommend Best Option)</option>
                    <option value="Self-Drive">Self-Drive</option>
                    <option value="Chauffeur-Driven">Chauffeur-Driven</option>
                    <option value="Airport & Outstation">Airport &amp; Outstation</option>
                  </select>
                </label>
              </div>

              {submitted ? (
                <div className="p-5 rounded-xl bg-[#0B0C0F] border border-[#D6B46C]/40 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#D6B46C]/15 border border-[#D6B46C]/40 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-[#D6B46C]" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F2ED]">
                        Demo Enquiry Prepared (Client Preview)
                      </h3>
                      <p className="text-xs text-[#9A9FA8] mt-1 leading-relaxed">
                        This interactive demo does not simulate live availability or send an
                        automatic booking confirmation. In production, this payload routes to your
                        CRM, email desk, or WhatsApp Business API for staff confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#191C22] hover:bg-[#232730] border border-[#262A33] text-[#F4F2ED] text-xs font-medium transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#D6B46C]" />
                          <span>Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#D6B46C]" />
                          <span>Copy Enquiry Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 rounded-xl text-xs text-[#9A9FA8] hover:text-[#F4F2ED]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="block">
                      <span className="text-xs text-[#9A9FA8] block mb-1">
                        Your Name <span className="text-[#D6B46C]">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-[#9A9FA8] block mb-1">
                        Mobile / WhatsApp <span className="text-[#D6B46C]">*</span>
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs text-[#9A9FA8] block mb-1">
                      Email (optional)
                    </span>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs text-[#9A9FA8] block mb-1">
                      Trip Notes or Route Details (optional)
                    </span>
                    <textarea
                      rows={3}
                      placeholder="Flight timing, destination stops, child seat, or weekly package request..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-[#0B0C0F] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED] resize-none"
                    />
                  </label>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 h-11 px-5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Trip Enquiry</span>
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-11 px-5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enquire via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
