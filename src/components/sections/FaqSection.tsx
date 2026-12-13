import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faqs';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faqs" className="py-20 sm:py-24 bg-[#07080A] border-t border-[#262A33]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base">
            Clear answers on mileage allowances, fuel policy, documents, and enquiry confirmation.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#111317] border border-[#262A33] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#191C22]/50 transition-colors"
                >
                  <div>
                    <span className="text-[11px] text-[#D6B46C] font-medium block mb-1">
                      {item.category}
                    </span>
                    <span className="font-display text-base font-medium text-[#F4F2ED]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9A9FA8] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#D6B46C]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#9A9FA8] leading-relaxed border-t border-[#262A33]/50">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
