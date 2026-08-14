import React from "react";
import { CheckCircle2, AlertTriangle, ShieldCheck, Zap } from "lucide-react";
import type { CarStatus } from "../../types/car";

export const VerifiedBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 backdrop-blur-md shadow-sm ${className}`}>
    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
    <span>Sravan Verified</span>
  </span>
);

export const FeaturedBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 backdrop-blur-md shadow-sm ${className}`}>
    <Zap className="w-3.5 h-3.5 text-indigo-400 fill-current" />
    <span>Featured</span>
  </span>
);

export const StatusBadge: React.FC<{ status: CarStatus; className?: string }> = ({ status, className = "" }) => {
  switch (status) {
    case "available":
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 ${className}`}>
          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Available
        </span>
      );
    case "sold":
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 ${className}`}>
          Sold
        </span>
      );
    case "booked":
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 ${className}`}>
          Booked
        </span>
      );
    case "out_of_stock":
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 ${className}`}>
          <AlertTriangle className="w-3 h-3 text-amber-400" /> Out of Stock
        </span>
      );
    default:
      return null;
  }
};
