import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Phone, Calculator, CheckCircle2, ChevronRight } from "lucide-react";
import { useCarStore } from "../store/useCarStore";
import { VerifiedBadge, FeaturedBadge, StatusBadge } from "../components/common/Badge";
import { TestDriveModal } from "../components/buy/TestDriveModal";
import { CarCard } from "../components/buy/CarCard";

export const BuyDetailPage: React.FC = () => {
  const { carId } = useParams<{ carId: string }>();
  const { getCarById, cars } = useCarStore();

  const car = getCarById(carId || "");

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isTestDriveOpen, setIsTestDriveOpen] = useState(false);

  const [tenureYears, setTenureYears] = useState(5);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const interestRatePerAnnum = 9.5;

  if (!car || car.type !== "buy") {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold font-heading mb-2">Car Not Found</h2>
        <p className="text-slate-600 text-sm mb-6">The used car you requested does not exist or has been removed.</p>
        <Link to="/buy" className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-sm">
          Return to Used Car Listings
        </Link>
      </div>
    );
  }

  const isUnavailable = car.status === "sold" || car.status === "out_of_stock";

  const downPayment = (car.price * downPaymentPercent) / 100;
  const loanAmount = car.price - downPayment;
  const monthlyInterestRate = interestRatePerAnnum / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emiMonthly =
    loanAmount > 0
      ? Math.round(
          (loanAmount *
            monthlyInterestRate *
            Math.pow(1 + monthlyInterestRate, totalMonths)) /
            (Math.pow(1 + monthlyInterestRate, totalMonths) - 1)
        )
      : 0;

  const similarCars = cars
    .filter((c) => c.type === "buy" && c.id !== car.id && c.brand === car.brand)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/buy" className="hover:text-slate-900">Buy Used Cars</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-indigo-600 font-bold">{car.brand} {car.model}</span>
        </div>

        {/* Top Header & Price Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                {car.year} Model
              </span>
              {car.verified && <VerifiedBadge />}
              {car.featured && <FeaturedBadge />}
              <StatusBadge status={car.status} />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              {car.brand} {car.model}
            </h1>
            <p className="text-sm text-slate-600 font-medium mt-1">
              {car.variant || `${car.fuelType} • ${car.transmission}`} • Located in {car.location}, Hyderabad
            </p>
          </div>

          <div>
            <span className="text-xs text-slate-500 uppercase tracking-wider block font-bold">Price</span>
            <div className="text-3xl sm:text-4xl font-extrabold text-indigo-700 font-heading">
              ₹ {(car.price / 100000).toFixed(2)} Lakhs
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Est. EMI starting at <strong className="text-slate-900">₹ {emiMonthly.toLocaleString("en-IN")}/mo</strong>
            </span>
          </div>
        </div>

        {/* Gallery & Action CTA Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Main Active Image View */}
            <div className="relative w-full h-[380px] sm:h-[480px] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
              <img
                src={car.images[activeImageIndex]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              
              {isUnavailable && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                  <span className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-black text-xl uppercase tracking-widest border border-rose-400/40 rotate-[-4deg]">
                    {car.status === "sold" ? "CAR SOLD OUT" : "OUT OF STOCK"}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {car.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {car.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? "border-indigo-600 ring-2 ring-indigo-600/30 scale-105"
                        : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Car Description Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Overview & Seller Comments</h3>
              <p className="text-slate-700 text-sm leading-relaxed">
                {car.description}
              </p>
            </div>

            {/* Feature Tag Chips */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Key Features & Options</h3>
              <div className="flex flex-wrap gap-2">
                {car.features.map((feat, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Col: Specs & Booking Box */}
          <div className="space-y-6">
            
            {/* Quick Action Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-lg">
              <h3 className="text-lg font-bold text-slate-900 font-heading">Interested in this Car?</h3>
              
              {!isUnavailable ? (
                <div className="space-y-3">
                  <button
                    onClick={() => setIsTestDriveOpen(true)}
                    className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-extrabold text-sm hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
                  >
                    Book Home Test Drive
                  </button>

                  <a
                    href="https://wa.me/919876543210?text=Hi%20Sravan%20Cars,%20I'm%20interested%20in%20buying%20the%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-2xl bg-slate-50 text-indigo-700 border border-indigo-200 font-extrabold text-sm hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-indigo-600" /> Contact Seller on WhatsApp
                  </a>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-center text-xs font-bold">
                  This car is no longer available for booking.
                </div>
              )}

              <div className="pt-2 text-center text-[11px] text-slate-500 font-medium">
                100% RC Transfer Guarantee • Hyderabad Clearance
              </div>
            </div>

            {/* Spec Sheet Table */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 font-heading">Vehicle Specifications</h3>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Make Year</span>
                  <span className="font-extrabold text-slate-900">{car.year}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">KM Driven</span>
                  <span className="font-extrabold text-slate-900">{car.kmDriven?.toLocaleString("en-IN")} km</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Fuel Type</span>
                  <span className="font-extrabold text-slate-900">{car.fuelType}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Transmission</span>
                  <span className="font-extrabold text-slate-900">{car.transmission}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Number of Owners</span>
                  <span className="font-extrabold text-slate-900">{car.owners || 1}st Owner</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-semibold">Registration State</span>
                  <span className="font-extrabold text-slate-900">TS (Telangana)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 font-semibold">Hub Location</span>
                  <span className="font-extrabold text-indigo-700">{car.location}, Hyderabad</span>
                </div>
              </div>
            </div>

            {/* Interactive EMI Estimate Calculator Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-slate-900 font-heading">EMI Calculator Estimate</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-600 font-medium mb-1">
                    <span>Down Payment ({downPaymentPercent}%)</span>
                    <span className="text-slate-900 font-bold">₹ {downPayment.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-600 font-medium mb-1">
                    <span>Tenure ({tenureYears} Years)</span>
                    <span className="text-slate-900 font-bold">{tenureYears * 12} Months</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex justify-between items-center">
                  <span className="text-slate-600 font-medium">Calculated Monthly EMI:</span>
                  <span className="text-lg font-extrabold text-indigo-700 font-heading">₹ {emiMonthly.toLocaleString("en-IN")} /mo</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Similar Cars Section */}
        {similarCars.length > 0 && (
          <div className="pt-12 border-t border-slate-200 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 font-heading">
              Similar Used Cars You May Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarCars.map((simCar) => (
                <CarCard key={simCar.id} car={simCar} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Test Drive Modal */}
      <TestDriveModal
        car={car}
        isOpen={isTestDriveOpen}
        onClose={() => setIsTestDriveOpen(false)}
      />
    </div>
  );
};
