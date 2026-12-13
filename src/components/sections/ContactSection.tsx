import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { useBooking } from '../../context/BookingContext';
import { buildWhatsAppEnquiryUrl } from '../../utils/booking';

export function ContactSection() {
  const { query } = useBooking();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    query,
    customerName: name.trim() || undefined,
    customerPhone: phone.trim() || undefined,
    notes: message.trim() || undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#0B0C0F] border-t border-[#262A33]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details & WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F4F2ED] tracking-tight">
                Contact &amp; Reservations Desk
              </h2>
              <p className="text-[#9A9FA8] mt-3 text-sm sm:text-base leading-relaxed">
                Reach out with your travel dates, pickup hub, or custom package request. Business
                details below are configurable client placeholders.
              </p>
            </div>

            <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#D6B46C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F4F2ED]">Hub Address (Placeholder)</p>
                  <p className="text-xs text-[#9A9FA8] mt-1 leading-relaxed">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#D6B46C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F4F2ED]">Phone / Reservations</p>
                  <p className="text-xs text-[#9A9FA8] mt-1">{SITE_CONFIG.contact.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#D6B46C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F4F2ED]">Email</p>
                  <p className="text-xs text-[#9A9FA8] mt-1 break-all">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#D6B46C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#F4F2ED]">Operating Hours</p>
                  <p className="text-xs text-[#9A9FA8] mt-1">{SITE_CONFIG.contact.hours}</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp with Trip Details</span>
            </a>
          </div>

          {/* Direct Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#111317] border border-[#262A33] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-[#F4F2ED] mb-1">
                Send a General Enquiry
              </h3>
              <p className="text-xs text-[#9A9FA8] mb-6">
                Demo preview form — connects to your preferred email or CRM endpoint in production.
              </p>

              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#D6B46C]/15 border border-[#D6B46C]/40 flex items-center justify-center mx-auto text-[#D6B46C]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#F4F2ED]">
                    Demo Enquiry Recorded Locally
                  </h4>
                  <p className="text-sm text-[#9A9FA8] max-w-md mx-auto">
                    Your sample message has been validated in the UI preview. Use the WhatsApp CTA
                    to test live pre-filled itinerary messaging.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="text-xs font-medium text-[#D6B46C] hover:underline pt-2"
                  >
                    Reset Demo Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-xs text-[#9A9FA8] block mb-1.5">
                        Full Name <span className="text-[#D6B46C]">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#07080A] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-[#9A9FA8] block mb-1.5">
                        Phone / WhatsApp <span className="text-[#D6B46C]">*</span>
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#07080A] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs text-[#9A9FA8] block mb-1.5">
                      Message / Itinerary <span className="text-[#D6B46C]">*</span>
                    </span>
                    <textarea
                      required
                      rows={4}
                      placeholder="Preferred vehicle, travel dates, pickup hub, or multi-day tour requirement..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3.5 rounded-xl bg-[#07080A] border border-[#262A33] focus:border-[#D6B46C] focus:outline-none text-sm text-[#F4F2ED] resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full h-11 rounded-xl bg-[#D6B46C] hover:bg-[#DFC37E] text-[#07080A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Preview Enquiry Submission</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
