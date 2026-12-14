import { MessageCircle, MessageSquare } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { buildWhatsAppEnquiryUrl } from '../../utils/booking';

export function MobileStickyBar() {
  const { query, openEnquiry } = useBooking();
  const whatsappUrl = buildWhatsAppEnquiryUrl({ query });

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#07080A]/92 backdrop-blur-lg border-t border-[#262A33] px-4 py-2.5">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openEnquiry(null)}
          className="h-11 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Enquire Now</span>
        </button>
      </div>
    </div>
  );
}
