import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Car, Key, ArrowRight, MapPin, Zap } from "lucide-react";

export const HeroSplit: React.FC = () => {
  const [hoveredSide, setHoveredSide] = useState<"buy" | "rent" | null>(null);
  const navigate = useNavigate();

  return (
    <div className="relative w-full min-h-[90vh] lg:min-h-screen bg-[#0b0f19] flex flex-col lg:flex-row overflow-hidden pt-20 lg:pt-0">
      
      {/* LEFT HALF — BUY CARS (Electric Indigo / Violet Theme) */}
      <motion.div
        onHoverStart={() => setHoveredSide("buy")}
        onHoverEnd={() => setHoveredSide(null)}
        onClick={() => navigate("/buy")}
        animate={{
          flex: hoveredSide === "buy" ? 1.6 : hoveredSide === "rent" ? 0.7 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="relative flex-1 cursor-pointer overflow-hidden group min-h-[450px] lg:min-h-full flex flex-col justify-end p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/10"
      >
        {/* Background Image with Dark Gradient Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/75 to-[#0b0f19]/30 group-hover:via-[#0b0f19]/65 transition-colors" />

        {/* Content Box */}
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold backdrop-blur-md">
            <Car className="w-4 h-4 text-indigo-400" />
            <span>Pre-Owned Fleet Marketplace</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-none group-hover:text-indigo-200 transition-colors">
            BUY A <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-100">
              CERTIFIED CAR
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Own your next car with Fleetly verified 200+ point quality inspection, transparent service history, and instant RC transfer in Hyderabad.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <button className="px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-extrabold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-indigo-500/30 group-hover:bg-indigo-500 group-hover:translate-x-1 transition-all">
              <span>Browse Used Cars</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              15+ Cars in Stock
            </span>
          </div>
        </div>

        {/* Locality badge */}
        <div className="absolute top-6 right-6 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827]/80 border border-white/10 text-xs text-slate-300 backdrop-blur-md">
          <MapPin className="w-3.5 h-3.5 text-indigo-400" />
          <span>Gachibowli • Madhapur</span>
        </div>
      </motion.div>


      {/* RIGHT HALF — RENT CARS (Fleetly Mint Neon Green Theme) */}
      <motion.div
        onHoverStart={() => setHoveredSide("rent")}
        onHoverEnd={() => setHoveredSide(null)}
        onClick={() => navigate("/rent")}
        animate={{
          flex: hoveredSide === "rent" ? 1.6 : hoveredSide === "buy" ? 0.7 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="relative flex-1 cursor-pointer overflow-hidden group min-h-[450px] lg:min-h-full flex flex-col justify-end p-8 lg:p-16"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/75 to-[#0b0f19]/30 group-hover:via-[#0b0f19]/65 transition-colors" />

        {/* Content Box */}
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold backdrop-blur-md">
            <Key className="w-4 h-4 text-emerald-400" />
            <span>Self-Drive Fleet Rental</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-heading tracking-tight leading-none group-hover:text-emerald-200 transition-colors">
            RENT A <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-100">
              SELF-DRIVE CAR
            </span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Drive today, zero ownership hassles. Hourly & daily self-drive car rentals starting at ₹80/hr or ₹1,200/day across Hyderabad.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <button className="px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm sm:text-base flex items-center gap-2.5 shadow-lg shadow-emerald-500/30 group-hover:bg-emerald-400 group-hover:translate-x-1 transition-all">
              <span>Book Rental Car</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Instant Doorstep Delivery
            </span>
          </div>
        </div>

        {/* Badge */}
        <div className="absolute top-6 right-6 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111827]/80 border border-white/10 text-xs text-slate-300 backdrop-blur-md">
          <Zap className="w-3.5 h-3.5 text-emerald-400 fill-current" />
          <span>Zero Security Deposit</span>
        </div>
      </motion.div>

    </div>
  );
};
