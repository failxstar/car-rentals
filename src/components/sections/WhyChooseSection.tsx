import { CheckCircle2, FileCheck2, Shield, Sparkles } from 'lucide-react';
import { SITE_CONFIG, WHY_CHOOSE_ITEMS } from '../../config/site';

const PILLAR_ICONS = [FileCheck2, Sparkles, Shield, CheckCircle2];

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#07080A] border-t border-[#262A33]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight mb-4">
              Why Choose Our Rental Experience
            </h2>
            <p className="text-sm sm:text-base text-[#9A9FA8] leading-relaxed mb-6">
              Built around transparent local operations: clear daily allowances, inspected vehicles,
              and human verification before handover so every itinerary runs reliably.
            </p>

            <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-5 space-y-3 text-xs text-[#9A9FA8] leading-relaxed">
              <p className="text-sm font-semibold text-[#F4F2ED]">Key Policy Highlights</p>
              <p>• {SITE_CONFIG.policies.fuelPolicy}</p>
              <p>• {SITE_CONFIG.policies.mileageNote}</p>
              <p>• {SITE_CONFIG.policies.eligibilityNote}</p>
            </div>
          </div>

          {/* Right pillars */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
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
      </div>
    </section>
  );
}
