import React from "react";
import { Link } from "react-router-dom";
import { Calendar, Gauge, Fuel, MapPin, ArrowUpRight } from "lucide-react";
import type { Car } from "../../types/car";
import { VerifiedBadge, FeaturedBadge } from "../common/Badge";

interface CarCardProps {
  car: Car;
}

export const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const isUnavailable = car.status === "sold" || car.status === "out_of_stock";

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹ ${(price / 100000).toFixed(2)} Lakhs`;
    }
    return `₹ ${price.toLocaleString("en-IN")}`;
  };

  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-indigo-500/50 transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-xl relative ${
        isUnavailable ? "opacity-75" : "hover:-translate-y-1.5"
      }`}
    >
      {/* Image Header Container */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-100">
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {car.verified && <VerifiedBadge />}
          {car.featured && <FeaturedBadge />}
        </div>

        {/* Status Overlay Ribbon */}
        {isUnavailable && (
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="px-5 py-2 rounded-xl bg-rose-600 text-white font-black text-lg uppercase tracking-wider shadow-2xl border border-rose-400/40 rotate-[-6deg]">
              {car.status === "sold" ? "SOLD OUT" : "OUT OF STOCK"}
            </span>
          </div>
        )}

        {/* Location Pill Bottom Right */}
        <div className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-[11px] font-bold text-slate-800 backdrop-blur-md flex items-center gap-1 shadow-sm">
          <MapPin className="w-3 h-3 text-indigo-600" />
          <span>{car.location}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 font-heading group-hover:text-indigo-600 transition-colors line-clamp-1">
              {car.brand} {car.model}
            </h3>
            <p className="text-xs text-slate-500 font-medium line-clamp-1">
              {car.variant || `${car.fuelType} ${car.transmission}`}
            </p>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs text-slate-700">
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
              <Calendar className="w-3.5 h-3.5 text-indigo-600 mb-1" />
              <span className="font-extrabold text-slate-900">{car.year}</span>
              <span className="text-[10px] text-slate-500 font-semibold">Year</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
              <Gauge className="w-3.5 h-3.5 text-indigo-600 mb-1" />
              <span className="font-extrabold text-slate-900">
                {car.kmDriven ? `${(car.kmDriven / 1000).toFixed(0)}k km` : "N/A"}
              </span>
              <span className="text-[10px] text-slate-500 font-semibold">Driven</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
              <Fuel className="w-3.5 h-3.5 text-indigo-600 mb-1" />
              <span className="font-extrabold text-slate-900">{car.fuelType}</span>
              <span className="text-[10px] text-slate-500 font-semibold">{car.transmission}</span>
            </div>
          </div>

          {/* Feature Chips */}
          <div className="flex flex-wrap gap-1 pt-1">
            {car.features.slice(0, 3).map((feat, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Price & View Details Link */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">Price</span>
            <span className="text-xl font-extrabold text-indigo-700 font-heading">
              {formatPrice(car.price)}
            </span>
          </div>

          <Link
            to={`/buy/${car.id}`}
            className={`px-3.5 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1 transition-all ${
              isUnavailable
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/20"
            }`}
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
