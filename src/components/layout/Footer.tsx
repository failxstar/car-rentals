import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export function Footer() {
  return (
    <footer className="bg-[#07080A] border-t border-[#262A33] pt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#262A33]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#111317] border border-[#D6B46C]/45 flex items-center justify-center font-display font-semibold text-xs text-[#D6B46C]">
                {SITE_CONFIG.brand.shortMark}
              </div>
              <span className="font-display font-semibold text-base text-[#F4F2ED]">
                {SITE_CONFIG.brand.name}
              </span>
            </div>
            <p className="text-sm text-[#9A9FA8] leading-relaxed mb-4">
              Client approval prototype for a modern local &amp; luxury car rental platform.
              Structured to integrate live fleet data, verified reviews, and reservation APIs.
            </p>
            <span className="inline-block text-[11px] px-2.5 py-1 rounded-md bg-[#111317] border border-[#D6B46C]/30 text-[#E8D5A3]">
              Sample Demo · Configurable Content
            </span>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-4">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-[#9A9FA8]">
              <li>
                <Link to="/" className="hover:text-[#D6B46C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-[#D6B46C] transition-colors">
                  Vehicle Catalogue
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#D6B46C] transition-colors">
                  Rental Services
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-[#D6B46C] transition-colors">
                  Popular Destinations
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-[#D6B46C] transition-colors">
                  Booking Process
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#D6B46C] transition-colors">
                  FAQs &amp; Rental Rules
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D6B46C] transition-colors">
                  Contact &amp; Desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-4">
              Rental Policies (Summary)
            </h3>
            <ul className="space-y-2.5 text-xs text-[#9A9FA8] leading-relaxed">
              <li>• Fuel excluded (like-for-like handover level)</li>
              <li>• Clear daily km allowance &amp; extra-km pricing</li>
              <li>• Original driving licence &amp; ID required</li>
              <li>• Enquiry-first confirmation by team</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-[#F4F2ED] mb-4">
              Contact Placeholder
            </h3>
            <ul className="space-y-3 text-sm text-[#9A9FA8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B46C] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  {SITE_CONFIG.contact.addressLine1}
                  <br />
                  {SITE_CONFIG.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B46C] shrink-0" />
                <span className="text-xs">{SITE_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6B46C] shrink-0" />
                <span className="text-xs break-all">{SITE_CONFIG.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9A9FA8]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brand.name} · Client Approval Sample.
          </p>
          <p>
            Sample vehicles &amp; indicative tariffs shown for demonstration; replace with client
            fleet data before launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
