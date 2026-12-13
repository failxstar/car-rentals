import { CheckCircle2, FileCheck2, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOKING_STEPS, SITE_CONFIG, WHY_CHOOSE_ITEMS } from '../config/site';
import { useBooking } from '../context/BookingContext';

const PILLAR_ICONS = [FileCheck2, Sparkles, Shield, CheckCircle2];

export function ProcessPage() {
  const { openEnquiry } = useBooking();

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111317] border border-[#D6B46C]/30 text-xs text-[#E8D5A3] mb-4">
            <Shield className="w-3.5 h-3.5 text-[#D6B46C]" />
            <span>Enquiry-First Verification Journey</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F2ED] tracking-tight">
            Booking Process &amp; Policies
          </h1>
          <p className="text-[#9A9FA8] mt-4 text-sm sm:text-base leading-relaxed">
            Every reservation follows a four-step verification process—no automated double-bookings,
            no hidden surcharges, and full tariff clarity before vehicle handover.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BOOKING_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 flex flex-col"
            >
              <span className="font-display text-3xl font-semibold text-[#D6B46C] tabular-nums mb-4">
                {item.step}
              </span>
              <h2 className="font-display text-lg font-semibold text-[#F4F2ED] mb-2">
                {item.title}
              </h2>
              <p className="text-sm text-[#9A9FA8] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Why Choose Pillars */}
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#F4F2ED] mb-6">
            Operating Standards
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#111317] border border-[#262A33] p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#191C22] border border-[#D6B46C]/30 flex items-center justify-center text-[#D6B46C] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#F4F2ED] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9A9FA8] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Policies */}
        <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#F4F2ED]">
            Rental Rules &amp; Tariff Policies
          </h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-[#9A9FA8] leading-relaxed">
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#F4F2ED]">Fuel Policy</h3>
              <p>{SITE_CONFIG.policies.fuelPolicy}</p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#F4F2ED]">Kilometre Allowance</h3>
              <p>{SITE_CONFIG.policies.mileageNote}</p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#F4F2ED]">Security Deposit</h3>
              <p>{SITE_CONFIG.policies.depositNote}</p>
            </div>
            <div className="space-y-1.5">
              <h3 className="font-semibold text-[#F4F2ED]">Eligibility &amp; Cancellation</h3>
              <p>
                {SITE_CONFIG.policies.eligibilityNote} {SITE_CONFIG.policies.cancellationNote}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#262A33] flex flex-wrap gap-3">
            <Link
              to="/fleet"
              className="h-11 px-5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm inline-flex items-center transition-colors"
            >
              Browse Sample Fleet
            </Link>
            <button
              type="button"
              onClick={() => openEnquiry(null)}
              className="h-11 px-5 rounded-xl bg-[#191C22] hover:bg-[#232730] border border-[#262A33] text-[#F4F2ED] font-medium text-sm transition-colors"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
