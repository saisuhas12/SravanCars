import React, { useState, useEffect, useMemo } from "react";
import { SlidersHorizontal, ArrowUpDown, X, Car as CarIcon, Search } from "lucide-react";
import { useCarStore } from "../store/useCarStore";
import type { BuyFilterState } from "../types/car";
import { CarCard } from "../components/buy/CarCard";
import { FilterSidebar } from "../components/buy/FilterSidebar";
import { SkeletonCard } from "../components/common/SkeletonCard";

const initialFilterState: BuyFilterState = {
  search: "",
  brand: "",
  minPrice: 0,
  maxPrice: 3500000,
  fuelType: "",
  transmission: "",
  minYear: 2015,
  maxYear: 2024,
  maxKm: 100000,
  location: "",
  sortBy: "latest"
};

export const BuyListingPage: React.FC = () => {
  const { cars } = useCarStore();
  const [filters, setFilters] = useState<BuyFilterState>(initialFilterState);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [filters]);

  const buyCars = useMemo(() => {
    return cars.filter((c) => c.type === "buy");
  }, [cars]);

  const filteredCars = useMemo(() => {
    return buyCars.filter((car) => {
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const fullTitle = `${car.brand} ${car.model} ${car.variant || ""}`.toLowerCase();
        if (!fullTitle.includes(query)) return false;
      }

      if (filters.brand && car.brand.toLowerCase() !== filters.brand.toLowerCase()) {
        return false;
      }

      if (car.price > filters.maxPrice) {
        return false;
      }

      if (filters.fuelType && car.fuelType !== filters.fuelType) {
        return false;
      }

      if (filters.transmission && car.transmission !== filters.transmission) {
        return false;
      }

      if (car.kmDriven && car.kmDriven > filters.maxKm) {
        return false;
      }

      if (filters.location && car.location !== filters.location) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "price_asc") return a.price - b.price;
      if (filters.sortBy === "price_desc") return b.price - a.price;
      if (filters.sortBy === "km_asc") return (a.kmDriven || 0) - (b.kmDriven || 0);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [buyCars, filters]);

  const resetFilters = () => {
    setFilters(initialFilterState);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 mb-2">
              <CarIcon className="w-3.5 h-3.5" /> Used Cars in Hyderabad
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Certified Pre-Owned Cars
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Explore 100% verified used cars with 200+ point inspection & warranty in Hyderabad.
            </p>
          </div>

          {/* Sort & Mobile Filter Toggle */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              <span>Filters ({filteredCars.length})</span>
            </button>

            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs shadow-sm">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <span className="text-slate-500 font-bold hidden sm:inline">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer pr-2"
              >
                <option value="latest">Latest Listed</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="km_asc">KM Driven: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          <div className="hidden lg:block lg:col-span-1">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              resetFilters={resetFilters}
              carCount={filteredCars.length}
            />
          </div>

          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 font-heading">
                  No Cars Found
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  We couldn't find any used car matching your current filter criteria. Try expanding your budget range or clearing selected brand filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-colors shadow-md"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm lg:hidden animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-white h-full overflow-y-auto p-5 space-y-4 border-l border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-bold text-slate-900 font-heading">Filter Cars</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              resetFilters={resetFilters}
              carCount={filteredCars.length}
            />

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm"
            >
              Show {filteredCars.length} Results
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
