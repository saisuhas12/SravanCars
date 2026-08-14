import React from "react";
import { Link } from "react-router-dom";
import { Users, Fuel, Gauge, MapPin, Key, ArrowRight } from "lucide-react";
import type { Car } from "../../types/car";
import { VerifiedBadge } from "../common/Badge";

interface RentCarCardProps {
  car: Car;
}

export const RentCarCard: React.FC<RentCarCardProps> = ({ car }) => {
  const isUnavailable = car.status === "booked" || car.status === "out_of_stock";

  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-500/50 transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-xl relative ${
        isUnavailable ? "opacity-75" : "hover:-translate-y-1.5"
      }`}
    >
      {/* Image Container */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-100">
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-600 text-white shadow-md">
            <Key className="w-3 h-3 text-white" /> Self-Drive
          </span>
          {car.verified && <VerifiedBadge />}
        </div>

        {/* Unavailable overlay */}
        {isUnavailable && (
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px] flex items-center justify-center z-20">
            <span className="px-5 py-2 rounded-xl bg-rose-600 text-white font-black text-lg uppercase tracking-wider shadow-2xl border border-rose-400/40 rotate-[-6deg]">
              {car.status === "booked" ? "CURRENTLY BOOKED" : "OUT OF STOCK"}
            </span>
          </div>
        )}

        {/* Location Pill */}
        <div className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-[11px] font-bold text-slate-800 backdrop-blur-md flex items-center gap-1 shadow-sm">
          <MapPin className="w-3 h-3 text-emerald-600" />
          <span>{car.location}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 font-heading group-hover:text-emerald-600 transition-colors line-clamp-1">
              {car.brand} {car.model}
            </h3>
            <p className="text-xs text-slate-500 font-medium line-clamp-1">
              {car.variant || `${car.fuelType} • ${car.transmission}`}
            </p>
          </div>

          {/* Quick specs grid */}
          <div className="grid grid-cols-3 gap-2 text-xs text-slate-700">
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center text-center">
              <Users className="w-3.5 h-3.5 text-emerald-600 mb-1" />
              <span className="font-extrabold text-slate-900">{car.seats} Seats</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center text-center">
              <Gauge className="w-3.5 h-3.5 text-emerald-600 mb-1" />
              <span className="font-extrabold text-slate-900">{car.transmission}</span>
            </div>

            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex flex-col items-center text-center">
              <Fuel className="w-3.5 h-3.5 text-emerald-600 mb-1" />
              <span className="font-extrabold text-slate-900">{car.fuelType}</span>
            </div>
          </div>

          {/* Feature chips */}
          <div className="flex flex-wrap gap-1">
            {car.features.slice(0, 3).map((feat, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Pricing & CTA */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-xl font-extrabold text-emerald-700 font-heading">
              ₹ {car.price.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-slate-500"> /day</span>
            </div>
            {car.priceHourly && (
              <span className="text-[11px] text-slate-500 font-semibold">
                or ₹ {car.priceHourly}/hr
              </span>
            )}
          </div>

          <Link
            to={`/rent/${car.id}`}
            className={`px-4 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 transition-all ${
              isUnavailable
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/20"
            }`}
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
