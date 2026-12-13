import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../data/faqs';

export function FaqsPage() {
  const categories = ['All', ...Array.from(new Set(FAQ_ITEMS.map((f) => f.category)))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === activeCategory);

  return (
    <main className="pt-28 pb-24 bg-[#07080A] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111317] border border-[#D6B46C]/30 text-xs text-[#E8D5A3] mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#D6B46C]" />
            <span>Rental Guidelines &amp; Answers</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F4F2ED] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-[#9A9FA8] mt-4 text-sm sm:text-base leading-relaxed">
            Answers covering daily tariffs, extra-km pricing, fuel rules, required documents, and
            how trip enquiries are confirmed.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-[#D6B46C] text-[#07080A] font-semibold'
                  : 'bg-[#111317] text-[#9A9FA8] hover:text-[#F4F2ED] border border-[#262A33]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3 mb-12">
          {visibleFaqs.map((item) => {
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

        <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F4F2ED]">
              Need clarification on a specific route or vehicle?
            </h2>
            <p className="text-xs text-[#9A9FA8] mt-1">
              Reach out directly via our contact desk or WhatsApp enquiry flow.
            </p>
          </div>
          <Link
            to="/contact"
            className="h-10 px-5 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] text-xs font-semibold inline-flex items-center shrink-0 transition-colors"
          >
            Go to Contact Page
          </Link>
        </div>
      </div>
    </main>
  );
}
