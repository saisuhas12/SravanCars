import React, { useState } from "react";
import { X, User, Phone, Mail, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import type { Car } from "../../types/car";
import { useCarStore } from "../../store/useCarStore";

interface BookingModalProps {
  car: Car;
  pickupDate: string;
  pickupTime: string;
  dropDate: string;
  dropTime: string;
  totalDays: number;
  totalPrice: number;
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  car,
  pickupDate,
  pickupTime,
  dropDate,
  dropTime,
  totalDays,
  totalPrice,
  isOpen,
  onClose
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [dlNumber, setDlNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [bookingId, setBookingId] = useState("");

  const { updateCarStatus } = useCarStore();

  if (!isOpen) return null;

  const handleNextToStep2 = () => {
    setStep(2);
  };

  const handleNextToStep3 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !dlNumber) {
      toast.error("Please fill in Name, Phone, and Driving License Number.");
      return;
    }
    setStep(3);
    toast.success("DEMO OTP sent to your phone number: 1234");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      toast.error("Please enter a 4-digit demo OTP.");
      return;
    }

    // Generate fake booking ID
    const generatedId = `HYD-RENT-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingId(generatedId);

    // Update car status to 'booked' in shared state & localStorage
    updateCarStatus(car.id, "booked");

    setStep(4);
    toast.success("Booking confirmed successfully!");
  };

  const handleCloseAndReset = () => {
    setStep(1);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setDlNumber("");
    setOtp("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header & Step Indicator */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-sm">
              {step}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">
                {step === 1 && "Step 1: Confirm Rental Dates"}
                {step === 2 && "Step 2: Customer Details"}
                {step === 3 && "Step 3: Verification (DEMO OTP)"}
                {step === 4 && "Booking Confirmed!"}
              </h3>
              <span className="text-xs text-slate-400">
                {car.brand} {car.model} • {car.location}, Hyderabad
              </span>
            </div>
          </div>

          <button
            onClick={handleCloseAndReset}
            className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: CONFIRM DATES */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-sm">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Pickup:</span>
                <span className="text-white font-semibold">{pickupDate} at {pickupTime}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Dropoff:</span>
                <span className="text-white font-semibold">{dropDate} at {dropTime}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-xs pt-2 border-t border-slate-900">
                <span>Total Duration:</span>
                <span className="text-emerald-400 font-bold">{totalDays} Day(s)</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>Location:</span>
                <span className="text-white font-semibold">Sravan Cars Hub ({car.location})</span>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Rental Fee ({totalDays} days @ ₹{car.price}/day)</span>
                <span className="text-white">₹ {(car.price * totalDays).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Refundable Security Deposit</span>
                <span className="text-emerald-400 font-medium">₹ 0 (Zero Deposit)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Doorstep Delivery & Fastag</span>
                <span className="text-emerald-400 font-medium">FREE</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold">
                <span className="text-white">Total Payable:</span>
                <span className="text-emerald-400 font-heading text-lg">₹ {totalPrice.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={handleNextToStep2}
              className="w-full py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <span>Proceed to Customer Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: CUSTOMER DETAILS */}
        {step === 2 && (
          <form onSubmit={handleNextToStep3} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Sravan Kumar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Mobile Phone Number *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address (Optional)</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  placeholder="sravan@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Driving License (DL) Number *</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="TS09 20210012345"
                  value={dlNumber}
                  onChange={(e) => setDlNumber(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none uppercase font-mono"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-sm hover:bg-slate-700"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <span>Send Verification OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: OTP VERIFICATION */}
        {step === 3 && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            <div className="text-center space-y-2">
              <p className="text-xs text-slate-300">
                Enter the 4-digit code sent to <span className="text-emerald-400 font-mono">{customerPhone}</span>
              </p>
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 text-xs font-semibold">
                // DEMO MOCK: Enter any 4-digit OTP code (e.g. 1234)
              </div>
            </div>

            <div>
              <input
                type="text"
                maxLength={4}
                required
                autoFocus
                placeholder="1 2 3 4"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full text-center text-3xl font-mono tracking-widest bg-slate-950 border border-slate-800 rounded-2xl py-3 text-emerald-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-sm hover:bg-slate-700"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20"
              >
                Verify & Confirm Booking
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: SUCCESS CONFIRMATION */}
        {step === 4 && (
          <div className="text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white font-heading">
                Rental Trip Reserved!
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Your self-drive booking is confirmed. Show this booking ID at pickup.
              </p>
            </div>

            {/* Summary card */}
            <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-left text-xs space-y-2.5">
              <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                <span className="text-slate-400">Booking ID:</span>
                <span className="text-amber-400 font-mono font-bold text-sm">{bookingId}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Vehicle:</span>
                <span className="text-white font-medium">{car.brand} {car.model}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Customer:</span>
                <span className="text-white font-medium">{customerName} ({customerPhone})</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>DL Number:</span>
                <span className="text-white font-mono">{dlNumber}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Dates:</span>
                <span className="text-white font-medium">{pickupDate} to {dropDate} ({totalDays} days)</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-2 border-t border-slate-900 text-sm font-bold">
                <span className="text-slate-300">Total Paid (Mock):</span>
                <span className="text-emerald-400 font-heading">₹ {totalPrice.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={handleCloseAndReset}
              className="w-full py-3.5 rounded-xl bg-slate-800 text-slate-200 font-bold text-sm hover:bg-slate-700 transition-colors"
            >
              Done & Return to Listings
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
