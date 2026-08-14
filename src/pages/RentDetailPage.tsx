import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, ChevronRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useCarStore } from "../store/useCarStore";
import { VerifiedBadge, StatusBadge } from "../components/common/Badge";
import { BookingModal } from "../components/rent/BookingModal";
import { RentCarCard } from "../components/rent/RentCarCard";

export const RentDetailPage: React.FC = () => {
  const { carId } = useParams<{ carId: string }>();
  const { getCarById, cars } = useCarStore();

  const car = getCarById(carId || "");

  const todayStr = new Date().toISOString().split("T")[0];
  const nextDayStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [pickupDate, setPickupDate] = useState(todayStr);
  const [pickupTime, setPickupTime] = useState("09:00");
  const [dropDate, setDropDate] = useState(nextDayStr);
  const [dropTime, setDropTime] = useState("09:00");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const totalDays = useMemo(() => {
    const start = new Date(`${pickupDate}T${pickupTime}`).getTime();
    const end = new Date(`${dropDate}T${dropTime}`).getTime();
    const diffMs = end - start;
    if (isNaN(diffMs) || diffMs <= 0) return 1;
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return Math.max(1, days);
  }, [pickupDate, pickupTime, dropDate, dropTime]);

  if (!car || car.type !== "rent") {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold font-heading mb-2">Rental Car Not Found</h2>
        <p className="text-slate-600 text-sm mb-6">The rental car you requested does not exist or has been unlisted.</p>
        <Link to="/rent" className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">
          Return to Self-Drive Rental Cars
        </Link>
      </div>
    );
  }

  const isUnavailable = car.status === "booked" || car.status === "out_of_stock";
  const totalPrice = car.price * totalDays;

  const similarRentCars = cars
    .filter((c) => c.type === "rent" && c.id !== car.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/rent" className="hover:text-slate-900">Self-Drive Rentals</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-emerald-600 font-bold">{car.brand} {car.model}</span>
        </div>

        {/* Title & Top Specs */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                Self-Drive Rental
              </span>
              {car.verified && <VerifiedBadge />}
              <StatusBadge status={car.status} />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              {car.brand} {car.model}
            </h1>
            <p className="text-sm text-slate-600 font-medium mt-1">
              {car.variant || `${car.fuelType} • ${car.transmission}`} • Pickup from {car.location}, Hyderabad
            </p>
          </div>

          <div>
            <span className="text-xs text-slate-500 uppercase tracking-wider block font-bold">Daily Tariff</span>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-700 font-heading">
              ₹ {car.price.toLocaleString("en-IN")}
              <span className="text-sm font-normal text-slate-500"> /day</span>
            </div>
            {car.priceHourly && (
              <span className="text-xs text-slate-500 font-medium">
                Hourly rate: <strong className="text-slate-900">₹ {car.priceHourly}/hr</strong>
              </span>
            )}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Gallery Image */}
            <div className="relative w-full h-[380px] sm:h-[460px] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
              <img
                src={car.images[activeImageIndex]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
              />

              {isUnavailable && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                  <span className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-black text-xl uppercase tracking-widest border border-rose-400/40 rotate-[-4deg]">
                    {car.status === "booked" ? "CURRENTLY BOOKED" : "OUT OF STOCK"}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {car.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {car.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? "border-emerald-600 ring-2 ring-emerald-600/30 scale-105"
                        : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Trip Experience & Vehicle Condition</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {car.description}
              </p>
            </div>

            {/* Rental Policy Terms */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Rental Policies & Inclusions</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-emerald-700 font-extrabold block">Security Deposit</span>
                  <p className="text-slate-700">₹ 0 (Zero Security Deposit with digital KYC verification).</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-emerald-700 font-extrabold block">Kilometer Allowance</span>
                  <p className="text-slate-700">Includes 300 km/day free. Excess @ ₹9/km.</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-emerald-700 font-extrabold block">Fuel Policy</span>
                  <p className="text-slate-700">Same-to-Same: Return with equal fuel level as pickup.</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                  <span className="text-emerald-700 font-extrabold block">Tolls & Fastag</span>
                  <p className="text-slate-700">Auto-recharged Fastag sticker pre-attached.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Col: Live Price Calculator */}
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6 shadow-lg sticky top-28">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900 font-heading">Live Price Calculator</h3>
                <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-bold border border-emerald-200">
                  Instant Booking
                </span>
              </div>

              {/* Date & Time Selectors */}
              <div className="space-y-4 text-xs">
                
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">Pickup Date & Time</label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2 relative">
                      <Calendar className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
                      <input
                        type="date"
                        min={todayStr}
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-2 py-2 text-slate-900 font-semibold focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                    <div className="relative">
                      <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-1 py-2 text-slate-900 font-semibold focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 block">Dropoff Date & Time</label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2 relative">
                      <Calendar className="w-4 h-4 text-emerald-600 absolute left-3 top-2.5" />
                      <input
                        type="date"
                        min={pickupDate}
                        value={dropDate}
                        onChange={(e) => setDropDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-2 py-2 text-slate-900 font-semibold focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                    <div className="relative">
                      <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        type="time"
                        value={dropTime}
                        onChange={(e) => setDropTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-1 py-2 text-slate-900 font-semibold focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Price Summary */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Selected Duration:</span>
                  <span className="text-slate-900 font-bold">{totalDays} Day(s)</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Rate per day:</span>
                  <span className="text-slate-900 font-semibold">₹ {car.price.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Doorstep Delivery Fee:</span>
                  <span className="text-emerald-700 font-bold">FREE</span>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-xs font-bold text-slate-700">Total Estimate:</span>
                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-2xl font-extrabold text-emerald-700 font-heading"
                  >
                    ₹ {totalPrice.toLocaleString("en-IN")}
                  </motion.span>
                </div>
              </div>

              {/* Booking CTA */}
              {!isUnavailable ? (
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-extrabold text-base hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <span>Book Now for ₹ {totalPrice.toLocaleString("en-IN")}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-center text-xs font-bold">
                  Car is currently unavailable or booked out.
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Similar Rental Cars */}
        {similarRentCars.length > 0 && (
          <div className="pt-12 border-t border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 font-heading">
              Other Rental Cars Available in Hyderabad
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarRentCars.map((sCar) => (
                <RentCarCard key={sCar.id} car={sCar} />
              ))}
            </div>
          </div>
        )}

      </div>

      <BookingModal
        car={car}
        pickupDate={pickupDate}
        pickupTime={pickupTime}
        dropDate={dropDate}
        dropTime={dropTime}
        totalDays={totalDays}
        totalPrice={totalPrice}
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </div>
  );
};
