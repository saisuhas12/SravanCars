import React from "react";
import { motion } from "framer-motion";
import { Users, Car, Star, ShieldCheck, Zap } from "lucide-react";

export const StatSection: React.FC = () => {
  const stats = [
    {
      icon: Car,
      value: "500+",
      label: "Used Cars Sold",
      desc: "In Hyderabad & Telangana",
      color: "from-indigo-600 to-purple-600",
    },
    {
      icon: Users,
      value: "10,000+",
      label: "Self-Drive Trips",
      desc: "Satisfied weekend roadtrippers",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: Star,
      value: "4.8 ★",
      label: "Google Rating",
      desc: "Based on 1,200+ user reviews",
      color: "from-amber-400 to-orange-500",
    },
    {
      icon: ShieldCheck,
      value: "200+",
      label: "Quality Checks",
      desc: "Per car before listing",
      color: "from-cyan-500 to-blue-600",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-emerald-700 text-xs font-bold shadow-sm">
            <Zap className="w-3.5 h-3.5 fill-current text-emerald-600" />
            <span>Hyderabad's #1 Mobility Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading tracking-tight">
            Why Motorists Choose <span className="text-emerald-600">Sravan Cars</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Delivering fleet excellence across Hyderabad for over 6 years. Honest pricing, certified vehicles, and 24/7 customer support.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-emerald-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-xl relative overflow-hidden"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 text-white shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div className="text-3xl font-extrabold text-slate-900 font-heading mb-1 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-800 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500">
                  {stat.desc}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
