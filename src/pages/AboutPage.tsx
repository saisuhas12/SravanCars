import React from "react";
import { MapPin, Award, Car, Key, CheckCircle2 } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <Award className="w-3.5 h-3.5 text-emerald-600" /> Sravan Cars Hyderabad Story
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-heading">
            Redefining Car Ownership & Rentals
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Founded in Hyderabad, Sravan Cars offers a dual-service mobility platform built on trust, transparency, and zero compromises.
          </p>
        </div>

        {/* 2 Grid Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-heading">1. Used Car Marketplace</h3>
            <p className="text-slate-700 text-sm leading-relaxed">
              Every pre-owned car listed on Sravan Cars undergoes a stringent 200-point mechanical, electrical, and structural evaluation. We take care of complete RTO document verification, ownership transfer, and post-sale support.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-semibold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Non-Accidental & Non-Flooded Guarantee
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> 100% RC Transfer Assistance in Telangana
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" /> Doorstep Test Drive across Hyderabad
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <Key className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-heading">2. Self-Drive Rentals</h3>
            <p className="text-slate-700 text-sm leading-relaxed">
              Whether you need a hatch for daily commuting or an SUV for a highway getaway to Srisailam or Goa, our fleet of sanitized self-drive cars is available 24/7 with zero security deposit options.
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-semibold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Zero Security Deposit with KYC
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Doorstep Pickup & Drop at HITEC City / Gachibowli
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Fastag Pre-Attached for Highway Tolls
              </li>
            </ul>
          </div>

        </div>

        {/* Hyderabad Hub Locations */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 font-heading">Our Hub Locations in Hyderabad</h3>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Conveniently located near IT parks, residential hubs, and transit points across Hyderabad.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {[
              "HITEC City Hub",
              "Gachibowli Financial District",
              "Kukatpally Housing Board",
              "Banjara Hills Rd #12",
              "Kondapur Junction",
              "Begumpet Metro Hub"
            ].map((loc, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {loc}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
