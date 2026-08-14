import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Rajesh Kumar",
      location: "Gachibowli, Hyderabad",
      car: "Bought Hyundai Creta (2022)",
      rating: 5,
      comment: "Bought a 2022 Hyundai Creta from Sravan Cars. The RC transfer was completed within 10 days, and the vehicle condition matched the 200-point inspection report exactly! Highly recommended.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Sneha Reddy",
      location: "Madhapur, Hyderabad",
      car: "Rented Mahindra Thar for 3 Days",
      rating: 5,
      comment: "Rented a Thar for a weekend trip to Srisailam. The car was spotless, handed over right outside my IT park in HITEC City with full tank. Zero deposit hassle!",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Vikram Varma",
      location: "Kukatpally, Hyderabad",
      car: "Bought Honda City (2021)",
      rating: 5,
      comment: "Transparent pricing without any surprise agent commissions. Sravan Cars team arranged a 30-minute test drive right at my home in Kukatpally.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
          <h2 className="text-3xl font-bold text-slate-900 font-heading">
            What Hyderabad Drivers Say
          </h2>
          <p className="text-slate-600 text-sm">
            Read authentic reviews from car buyers and self-drive rental customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-all shadow-sm hover:shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-300" />
                </div>
                
                <p className="text-slate-700 text-sm leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1">
                    {rev.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-xs text-emerald-700 font-bold">{rev.car}</p>
                  <p className="text-[11px] text-slate-500">{rev.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
