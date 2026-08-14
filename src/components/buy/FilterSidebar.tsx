import React from "react";
import { Search, RotateCcw, SlidersHorizontal, MapPin } from "lucide-react";
import type { BuyFilterState } from "../../types/car";
import { HYDERABAD_LOCALITIES, ALL_BRANDS } from "../../data/mockCars";

interface FilterSidebarProps {
  filters: BuyFilterState;
  setFilters: React.Dispatch<React.SetStateAction<BuyFilterState>>;
  resetFilters: () => void;
  carCount: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  setFilters,
  resetFilters,
  carCount
}) => {
  const handleBrandChange = (brand: string) => {
    setFilters((prev) => ({
      ...prev,
      brand: prev.brand === brand ? "" : brand
    }));
  };

  return (
    <aside className="bg-white p-5 rounded-2xl border border-slate-200 space-y-6 text-slate-800 shadow-sm">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
          <h3 className="font-extrabold text-slate-900 font-heading text-lg">Filters</h3>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold border border-indigo-200">
            {carCount} Cars
          </span>
        </div>

        <button
          onClick={resetFilters}
          className="text-xs text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Search Model</label>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search Creta, Swift, City..."
            value={filters.search}
            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white"
          />
        </div>
      </div>

      {/* Brand Select */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Brand</label>
        <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
          <button
            onClick={() => setFilters((prev) => ({ ...prev, brand: "" }))}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
              filters.brand === ""
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            All Brands
          </button>
          {ALL_BRANDS.map((brand) => (
            <button
              key={brand}
              onClick={() => handleBrandChange(brand)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                filters.brand === brand
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Slider */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">Max Budget</span>
          <span className="font-extrabold text-indigo-600 font-heading text-sm">
            ₹ {(filters.maxPrice / 100000).toFixed(1)} Lakhs
          </span>
        </div>
        <input
          type="range"
          min={200000}
          max={3500000}
          step={50000}
          value={filters.maxPrice}
          onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
          className="w-full accent-indigo-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-bold">
          <span>₹ 2L</span>
          <span>₹ 15L</span>
          <span>₹ 35L+</span>
        </div>
      </div>

      {/* Fuel Type */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Fuel Type</label>
        <div className="grid grid-cols-2 gap-2">
          {["All", "Petrol", "Diesel", "CNG", "Electric"].map((fuel) => (
            <button
              key={fuel}
              onClick={() => setFilters((prev) => ({ ...prev, fuelType: fuel === "All" ? "" : fuel }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border text-center transition-colors ${
                (fuel === "All" && filters.fuelType === "") || filters.fuelType === fuel
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              {fuel}
            </button>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Transmission</label>
        <div className="grid grid-cols-3 gap-2">
          {["All", "Manual", "Automatic"].map((trans) => (
            <button
              key={trans}
              onClick={() => setFilters((prev) => ({ ...prev, transmission: trans === "All" ? "" : trans }))}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border text-center transition-colors ${
                (trans === "All" && filters.transmission === "") || filters.transmission === trans
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
              }`}
            >
              {trans}
            </button>
          ))}
        </div>
      </div>

      {/* Location Dropdown */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Hyderabad Locality</label>
        <div className="relative">
          <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <select
            value={filters.location}
            onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-indigo-600 cursor-pointer"
          >
            <option value="">All Localities</option>
            {HYDERABAD_LOCALITIES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

    </aside>
  );
};
