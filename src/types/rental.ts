export type VehicleCategory = 'budget' | 'premium' | 'luxury';

export type BodyType =
  | 'Hatchback'
  | 'Sedan'
  | 'Compact SUV'
  | 'MUV'
  | 'SUV'
  | 'Luxury Sedan';

export type TransmissionType = 'Manual' | 'Automatic';

export type FuelType = 'Petrol' | 'Diesel' | 'Petrol / Diesel';

export type RentalType = 'Self-Drive' | 'Chauffeur-Driven' | 'Airport & Outstation';

export interface VehicleGalleryImage {
  url: string;
  fallbackUrl?: string;
  label: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  bodyType: BodyType;
  seats: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  dailyRate: number;
  includedKmPerDay: number;
  extraKmRate: number;
  rentalTypes: RentalType[];
  luggageCapacity: string;
  image: string;
  gallery: VehicleGalleryImage[];
  highlights: string[];
  /** Marks reference/sample data pending final client confirmation */
  isSampleListing: boolean;
}

export interface BookingQuery {
  pickupLocation: string;
  returnLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  category: 'all' | VehicleCategory;
  rentalType: 'all' | RentalType;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  distanceLabel: string;
  highlight: string;
  description: string;
  image?: string;
  category: 'Heritage & Pilgrimage' | 'Hill Station & Scenic' | 'Intercity Corridor';
}

export interface ServiceOffering {
  id: string;
  title: string;
  tag: string;
  description: string;
  rentalType: RentalType;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface VerifiedReview {
  id: string;
  reviewerName: string;
  city: string;
  rating: number;
  comment: string;
  verifiedSource: 'Google Business' | 'Verified Trip';
  verifiedDate: string;
}
