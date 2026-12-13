import { BookingSearchPanel } from '../components/booking/BookingSearchPanel';
import { FeaturedFleetSection } from '../components/fleet/FeaturedFleetSection';
import { HeroSection } from '../components/hero/HeroSection';
import { BookingProcessSection } from '../components/sections/BookingProcessSection';
import { ContactSection } from '../components/sections/ContactSection';
import { DestinationsSection } from '../components/sections/DestinationsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { VerifiedReviewsSection } from '../components/sections/VerifiedReviewsSection';
import { WhyChooseSection } from '../components/sections/WhyChooseSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <BookingSearchPanel mode="homepage" />
      <FeaturedFleetSection />
      <ServicesSection />
      <WhyChooseSection />
      <DestinationsSection />
      <BookingProcessSection />
      <VerifiedReviewsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
