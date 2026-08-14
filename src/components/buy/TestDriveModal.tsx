import React, { useState } from "react";
import { X, Calendar, User, Phone, CheckCircle2, Car } from "lucide-react";
import toast from "react-hot-toast";
import type { Car as CarType } from "../../types/car";

interface TestDriveModalProps {
  car: CarType;
  isOpen: boolean;
  onClose: () => void;
}

export const TestDriveModal: React.FC<TestDriveModalProps> = ({
  car,
  isOpen,
  onClose
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [locationChoice, setLocationChoice] = useState<"home" | "hub">("home");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !preferredDate) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // DEMO MOCK — replace with real backend booking API
    setSubmitted(true);
    toast.success(`Test drive request confirmed for ${car.brand} ${car.model}!`);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setPreferredDate("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/60 border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold border border-amber-500/20 mb-2">
                <Car className="w-3.5 h-3.5" /> Book Test Drive
              </div>
              <h3 className="text-2xl font-bold text-white font-heading">
                Experience {car.brand} {car.model}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {car.variant || `${car.year} • ${car.fuelType}`} • Price: ₹{(car.price / 100000).toFixed(2)} Lakhs
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Your Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sravan Reddy"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Preferred Date *</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">Test Drive Location</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLocationChoice("home")}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                      locationChoice === "home"
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-semibold"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    <span className="text-xs">Doorstep Delivery</span>
                    <span className="text-[10px] text-slate-500">We bring car to your address in {car.location}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocationChoice("hub")}
                    className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                      locationChoice === "hub"
                        ? "bg-amber-500/10 border-amber-500 text-amber-400 font-semibold"
                        : "bg-slate-950 border-slate-800 text-slate-400"
                    }`}
                  >
                    <span className="text-xs">Sravan Cars Hub</span>
                    <span className="text-[10px] text-slate-500">Visit our Gachibowli Hub</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                >
                  Confirm Test Drive Request (Free)
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Confirmation Success State */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl font-bold text-white font-heading">
              Test Drive Scheduled!
            </h3>
            
            <p className="text-slate-300 text-sm max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="text-amber-400 font-semibold">{name}</span>. Our team will call you at <span className="text-white font-mono">{phone}</span> to confirm your test drive on <span className="text-amber-400 font-semibold">{preferredDate}</span>.
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Vehicle:</span>
                <span className="text-white font-medium">{car.brand} {car.model} ({car.year})</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Location:</span>
                <span className="text-white font-medium">{locationChoice === "home" ? `Doorstep in ${car.location}` : "Sravan Hub, Gachibowli"}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Reference ID:</span>
                <span className="text-amber-400 font-mono">TD-HYD-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-700 transition-colors"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
