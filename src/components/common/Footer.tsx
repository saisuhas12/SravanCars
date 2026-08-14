import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, Zap } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-12 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-md">
                <Zap className="w-5 h-5 text-white fill-current stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-heading">
                SRAVAN <span className="text-emerald-400">CARS</span>
              </span>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Hyderabad's most trusted destination for buying certified second-hand cars and booking hassle-free self-drive rental cars. Transparent pricing, zero hidden charges.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Quality
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-indigo-300 font-medium">
                Hyderabad Hub
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase font-heading">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/buy" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-emerald-400" /> Buy Used Cars
                </Link>
              </li>
              <li>
                <Link to="/rent" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-emerald-400" /> Self-Drive Car Rental
                </Link>
              </li>
              <li>
                <Link to="/buy" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-emerald-400" /> Sell Your Car
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-emerald-400" /> Why Sravan Cars
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hyderabad Locations */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase font-heading">
              Localities
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>HITEC City Main Rd, Madhapur, Hyderabad</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Financial District, Gachibowli, Hyderabad</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Road No. 36, Jubilee Hills, Hyderabad</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase font-heading">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <a href="mailto:support@sravancars.com" className="hover:text-white transition-colors">
                  support@sravancars.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Mon – Sun: 8:00 AM – 9:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sravan Cars Pvt. Ltd. All rights reserved. Designed for Hyderabad motorists.</p>
          <div className="flex items-center gap-4">
            <Link to="/admin/login" className="hover:text-emerald-400 transition-colors">
              Admin Portal
            </Link>
            <span>•</span>
            <Link to="/about" className="hover:text-emerald-400 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-emerald-400 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
