import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Car, Key, Shield, Menu, X, PhoneCall, UserCheck, ChevronRight, Zap } from "lucide-react";
import { useAdminStore } from "../../store/useAdminStore";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAdminStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isBuyActive = location.pathname.startsWith("/buy");
  const isRentActive = location.pathname.startsWith("/rent");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl py-3 shadow-md border-b border-slate-200"
          : "bg-white/80 backdrop-blur-md py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-600 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
              <Zap className="w-5 h-5 text-white fill-current stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 font-heading group-hover:text-emerald-600 transition-colors">
                SRAVAN <span className="text-emerald-600">CARS</span>
              </span>
              <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                Hyderabad • Buy & Rent
              </span>
            </div>
          </Link>

          {/* Desktop Nav Pills */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/80 shadow-inner">
            <Link
              to="/buy"
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                isBuyActive
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/25"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Car className="w-4 h-4" />
              <span>Buy Used Cars</span>
            </Link>

            <Link
              to="/rent"
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                isRentActive
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Key className="w-4 h-4" />
              <span>Self-Drive Rent</span>
            </Link>
          </nav>

          {/* Right Action Items */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/about"
              className={`text-xs font-bold transition-colors ${
                location.pathname === "/about" ? "text-emerald-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`text-xs font-bold transition-colors ${
                location.pathname === "/contact" ? "text-emerald-600" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Contact
            </Link>

            {isAuthenticated ? (
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-bold hover:bg-indigo-100 transition-all"
              >
                <UserCheck className="w-3.5 h-3.5" />
                Fleet Dashboard
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 transition-colors px-2.5 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin Portal
              </Link>
            )}

            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-500 transition-all shadow-md shadow-emerald-600/20"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+91 98765 43210</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 focus:outline-none shadow-sm"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-4 pb-6 backdrop-blur-xl shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            <Link
              to="/buy"
              className={`flex items-center justify-between p-3 rounded-xl border text-sm font-bold ${
                isBuyActive
                  ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-indigo-600" />
                <span>Buy Used Cars</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            <Link
              to="/rent"
              className={`flex items-center justify-between p-3 rounded-xl border text-sm font-bold ${
                isRentActive
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <Key className="w-5 h-5 text-emerald-600" />
                <span>Self-Drive Rental Cars</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            <div className="grid grid-cols-2 gap-2 my-1">
              <Link
                to="/about"
                className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center text-xs font-semibold text-slate-700"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center text-xs font-semibold text-slate-700"
              >
                Contact
              </Link>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              {isAuthenticated ? (
                <Link
                  to="/admin/dashboard"
                  className="flex items-center gap-2 text-xs text-indigo-700 font-bold"
                >
                  <UserCheck className="w-4 h-4" /> Admin Portal
                </Link>
              ) : (
                <Link
                  to="/admin/login"
                  className="flex items-center gap-2 text-xs text-slate-600 font-semibold"
                >
                  <Shield className="w-4 h-4" /> Admin Login
                </Link>
              )}

              <a
                href="tel:+919876543210"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold text-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
