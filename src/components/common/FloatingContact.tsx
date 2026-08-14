import React from "react";
import { MessageCircle, Phone } from "lucide-react";

export const FloatingContact: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hi%20Sravan%20Cars,%20I'm%20interested%20in%20a%20car"
        target="_blank"
        rel="noopener noreferrer"
        className="relative group w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 hover:scale-110 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
        <MessageCircle className="w-6 h-6 fill-current" />
        
        {/* Tooltip on hover */}
        <span className="absolute right-14 top-2 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
          Chat on WhatsApp
        </span>
      </a>

      {/* Direct Call Button */}
      <a
        href="tel:+919876543210"
        className="relative group w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shadow-amber-500/30 hover:bg-amber-400 hover:scale-110 transition-all duration-300"
        aria-label="Call Sravan Cars"
      >
        <Phone className="w-5 h-5 fill-current" />

        {/* Tooltip on hover */}
        <span className="absolute right-14 top-2 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-800 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
          Call +91 98765 43210
        </span>
      </a>
    </div>
  );
};
