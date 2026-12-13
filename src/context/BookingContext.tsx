import React, { createContext, useContext, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { BookingQuery, Vehicle } from '../types/rental';
import { getDefaultDates } from '../utils/booking';

interface BookingContextValue {
  query: BookingQuery;
  setQuery: React.Dispatch<React.SetStateAction<BookingQuery>>;
  enquiryVehicle: Vehicle | null;
  isEnquiryOpen: boolean;
  openEnquiry: (vehicle?: Vehicle | null, customNote?: string) => void;
  closeEnquiry: () => void;
  prefilledNote: string;
}

const defaults = getDefaultDates();

const initialQuery: BookingQuery = {
  pickupLocation: SITE_CONFIG.locations.pickupPoints[0],
  returnLocation: SITE_CONFIG.locations.returnPoints[0],
  pickupDate: defaults.pickupDate,
  pickupTime: defaults.pickupTime,
  returnDate: defaults.returnDate,
  returnTime: defaults.returnTime,
  category: 'all',
  rentalType: 'all',
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState<BookingQuery>(initialQuery);
  const [enquiryVehicle, setEnquiryVehicle] = useState<Vehicle | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [prefilledNote, setPrefilledNote] = useState('');

  const openEnquiry = (vehicle: Vehicle | null = null, customNote = '') => {
    setEnquiryVehicle(vehicle);
    setPrefilledNote(customNote);
    setIsEnquiryOpen(true);
  };

  const closeEnquiry = () => {
    setIsEnquiryOpen(false);
  };

  return (
    <BookingContext.Provider
      value={{
        query,
        setQuery,
        enquiryVehicle,
        isEnquiryOpen,
        openEnquiry,
        closeEnquiry,
        prefilledNote,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}
