import React, { useState, useMemo, useEffect } from "react";
import { Key, Calendar, MapPin, Search, ArrowUpDown } from "lucide-react";
import { useCarStore } from "../store/useCarStore";
import { RentCarCard } from "../components/rent/RentCarCard";
import { SkeletonCard } from "../components/common/SkeletonCard";
import { HYDERABAD_LOCALITIES } from "../data/mockCars";

export const RentListingPage: React.FC = () => {
  const { cars } = useCarStore();
  
  const todayStr = new Date().toISOString().split("T")[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [pickupDate, setPickupDate] = useState(todayStr);
  const [dropDate, setDropDate] = useState(tomorrowStr);
  const [selectedLocality, setSelectedLocality] = useState("");
  
  const [search, setSearch] = useState("");
  const [selectedTransmission, setSelectedTransmission] = useState("All");
  const [selectedFuel, setSelectedFuel] = useState("All");
  const [maxPricePerDay, setMaxPricePerDay] = useState(5000);
  const [sortBy, setSortBy] = useState<"price_asc" | "price_desc" | "latest">("latest");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [search, selectedTransmission, selectedFuel, maxPricePerDay, selectedLocality]);

  const rentCars = useMemo(() => {
    return cars.filter((c) => c.type === "rent");
  }, [cars]);

  const filteredRentCars = useMemo(() => {
    return rentCars.filter((car) => {
      if (search) {
        const query = search.toLowerCase();
        const title = `${car.brand} ${car.model}`.toLowerCase();
        if (!title.includes(query)) return false;
      }

      if (car.price > maxPricePerDay) return false;

      if (selectedFuel !== "All" && car.fuelType !== selectedFuel) return false;

      if (selectedTransmission !== "All" && car.transmission !== selectedTransmission) return false;

      if (selectedLocality && car.location !== selectedLocality) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [rentCars, search, maxPricePerDay, selectedFuel, selectedTransmission, selectedLocality, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-2">
              <Key className="w-3.5 h-3.5 text-emerald-600" /> Self-Drive Car Rental
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Rent Self-Drive Cars in Hyderabad
            </h1>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              Drive yourself anywhere. Zero security deposit, unlimited km plans, and doorstep delivery across Hyderabad.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs shadow-sm">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <span className="text-slate-500 font-bold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer"
            >
              <option value="latest">Recommended</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Top Booking Search Bar */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-md space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Pickup Date */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Pickup Date</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                <input
                  type="date"
                  value={pickupDate}
                  min={todayStr}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Drop Date */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Dropoff Date</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                <input
                  type="date"
                  value={dropDate}
                  min={pickupDate}
                  onChange={(e) => setDropDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Locality Selector */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Hyderabad Hub / Locality</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-emerald-600 absolute left-3 top-3" />
                <select
                  value={selectedLocality}
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none cursor-pointer"
                >
                  <option value="">All Locations in Hyderabad</option>
                  {HYDERABAD_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Input */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Search Model</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Swift, Thar, Creta..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

          </div>

          {/* Filter Chips Bar */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-500 font-bold">Transmission:</span>
              {["All", "Manual", "Automatic"].map((trans) => (
                <button
                  key={trans}
                  onClick={() => setSelectedTransmission(trans)}
                  className={`px-3 py-1 rounded-full border text-xs font-bold transition-colors ${
                    selectedTransmission === trans
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {trans}
                </button>
              ))}

              <span className="text-slate-500 font-bold ml-2">Fuel:</span>
              {["All", "Petrol", "Diesel", "CNG"].map((fuel) => (
                <button
                  key={fuel}
                  onClick={() => setSelectedFuel(fuel)}
                  className={`px-3 py-1 rounded-full border text-xs font-bold transition-colors ${
                    selectedFuel === fuel
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {fuel}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-slate-600 font-bold">Max ₹{maxPricePerDay}/day</span>
              <input
                type="range"
                min={800}
                max={5000}
                step={200}
                value={maxPricePerDay}
                onChange={(e) => setMaxPricePerDay(Number(e.target.value))}
                className="w-28 accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

        </div>

        {/* Listings Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : filteredRentCars.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRentCars.map((car) => (
                <RentCarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-heading">
                No Rental Cars Available
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                No self-drive vehicles matched your filter parameters. Try adjusting your transmission preference or location filter.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedLocality("");
                  setSelectedTransmission("All");
                  setSelectedFuel("All");
                  setMaxPricePerDay(5000);
                }}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-colors shadow-md"
              >
                Reset All Rental Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
