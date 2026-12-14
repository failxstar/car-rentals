import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { EnquiryModal } from './components/booking/EnquiryModal';
import { Footer } from './components/layout/Footer';
import { MobileStickyBar } from './components/layout/MobileStickyBar';
import { Navbar } from './components/layout/Navbar';
import { BookingProvider } from './context/BookingContext';
import { ContactPage } from './pages/ContactPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { FaqsPage } from './pages/FaqsPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <BookingProvider>
        <div className="min-h-screen bg-[#07080A] text-[#F4F2ED] flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/fleet" element={<FleetPage />} />
              <Route path="/fleet/:slug" element={<VehicleDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
          <MobileStickyBar />
          <EnquiryModal />
        </div>
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
