export type CarType = "buy" | "rent";
export type FuelType = "Petrol" | "Diesel" | "CNG" | "Electric";
export type TransmissionType = "Manual" | "Automatic";
export type CarStatus = "available" | "sold" | "out_of_stock" | "booked";

export interface Car {
  id: string;
  type: CarType;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  images: string[];
  price: number;              // buy: total price in ₹ | rent: price per day in ₹
  priceHourly?: number;       // rent only, optional
  fuelType: FuelType;
  transmission: TransmissionType;
  seats: number;
  kmDriven?: number;          // buy only
  owners?: number;            // buy only
  city: string;
  location: string;           // locality, e.g. "Gachibowli"
  status: CarStatus;
  featured?: boolean;
  verified?: boolean;         // "assured / Sravan Verified" badge
  description: string;
  features: string[];         // tags: "Sunroof", "ABS", "Airbags", etc.
  createdAt: string;
}

export interface BuyFilterState {
  search: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  fuelType: string;
  transmission: string;
  minYear: number;
  maxYear: number;
  maxKm: number;
  location: string;
  sortBy: "price_asc" | "price_desc" | "latest" | "km_asc";
}

export interface RentFilterState {
  search: string;
  bodyType: string; // Hatchback, Sedan, SUV
  fuelType: string;
  transmission: string;
  maxPricePerDay: number;
  seats: number;
  sortBy: "price_asc" | "price_desc" | "rating";
}

export interface RentBookingDetails {
  carId: string;
  pickupDate: string;
  pickupTime: string;
  dropDate: string;
  dropTime: string;
  city: string;
  location: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  dlNumber: string;
  totalDays: number;
  totalPrice: number;
}
