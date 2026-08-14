import React from "react";
import { Link } from "react-router-dom";
import { Car, Key, ArrowRight } from "lucide-react";
import { HeroSplit } from "../components/landing/HeroSplit";
import { StatSection } from "../components/landing/StatSection";
import { Testimonials } from "../components/landing/Testimonials";
import { CarCard } from "../components/buy/CarCard";
import { RentCarCard } from "../components/rent/RentCarCard";
import { useCarStore } from "../store/useCarStore";

export const LandingPage: React.FC = () => {
  const { cars } = useCarStore();

  const featuredBuyCars = cars
    .filter((c) => c.type === "buy" && c.status === "available")
    .slice(0, 3);

  const featuredRentCars = cars
    .filter((c) => c.type === "rent" && c.status === "available")
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      
      {/* Hero Split */}
      <HeroSplit />

      {/* Trust Stat Section */}
      <StatSection />

      {/* Featured Buy Cars Section */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 mb-2">
                <Car className="w-3.5 h-3.5 text-indigo-600" /> Certified Used Cars
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
                Top Rated Used Cars in Hyderabad
              </h2>
            </div>

            <Link
              to="/buy"
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-indigo-700 font-extrabold text-xs border border-slate-200 flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>View All 15+ Used Cars</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBuyCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

        </div>
      </section>


      {/* Featured Rent Cars Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-2">
                <Key className="w-3.5 h-3.5 text-emerald-600" /> Self-Drive Vehicles
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 font-heading">
                Popular Self-Drive Rentals Today
              </h2>
            </div>

            <Link
              to="/rent"
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-emerald-700 font-extrabold text-xs border border-slate-200 flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <span>View All Self-Drive Cars</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredRentCars.map((car) => (
              <RentCarCard key={car.id} car={car} />
            ))}
          </div>

        </div>
      </section>

      {/* Customer Reviews & Testimonials */}
      <Testimonials />

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-emerald-600 to-teal-700 text-white border-t border-slate-200 relative overflow-hidden shadow-inner">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight drop-shadow-sm">
            Ready to Drive in Hyderabad?
          </h2>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            Whether you want to buy a certified pre-owned car or rent a self-drive vehicle for the weekend, Sravan Cars is here to serve you.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              to="/buy"
              className="px-8 py-4 rounded-2xl bg-white text-slate-900 font-extrabold text-base shadow-xl hover:bg-slate-100 transition-all"
            >
              Browse Used Cars for Sale
            </Link>

            <Link
              to="/rent"
              className="px-8 py-4 rounded-2xl bg-slate-900 text-white font-extrabold text-base shadow-xl hover:bg-slate-800 transition-all"
            >
              Book Self-Drive Rental
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
