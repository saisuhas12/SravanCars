import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Edit, Trash2, AlertTriangle, RotateCcw, Car as CarIcon, Key } from "lucide-react";
import toast from "react-hot-toast";
import { useCarStore } from "../store/useCarStore";
import type { CarStatus } from "../types/car";

export const AdminInventoryPage: React.FC = () => {
  const { cars, updateCarStatus, deleteCar, resetToDefaultData } = useCarStore();

  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | "buy" | "rent">("all");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredCars = cars.filter((c) => {
    if (selectedType !== "all" && c.type !== selectedType) return false;

    if (search) {
      const q = search.toLowerCase();
      const title = `${c.brand} ${c.model} ${c.location}`.toLowerCase();
      if (!title.includes(q)) return false;
    }
    return true;
  });

  const handleStatusChange = (id: string, newStatus: CarStatus) => {
    updateCarStatus(id, newStatus);
    toast.success(`Car status updated to '${newStatus}'! Reflects live on site.`);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirmId) {
      deleteCar(deleteConfirmId);
      toast.success("Vehicle deleted successfully.");
      setDeleteConfirmId(null);
    }
  };

  const handleResetData = () => {
    if (window.confirm("Reset inventory data back to default initial seed?")) {
      resetToDefaultData();
      toast.success("Inventory restored to initial 25 mock cars!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
              Manage Car Inventory
            </h1>
            <p className="text-sm text-slate-600 mt-1 font-medium">
              Add, edit, change status, or delete vehicles. Changes sync real-time to public listings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleResetData}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Seed Data
            </button>

            <Link
              to="/admin/inventory/add"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:bg-emerald-500 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Car
            </Link>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSelectedType("all")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedType === "all"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              All ({cars.length})
            </button>

            <button
              onClick={() => setSelectedType("buy")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedType === "buy"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              <CarIcon className="w-3.5 h-3.5" /> Buy ({cars.filter((c) => c.type === "buy").length})
            </button>

            <button
              onClick={() => setSelectedType("rent")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedType === "rent"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300"
              }`}
            >
              <Key className="w-3.5 h-3.5" /> Rent ({cars.filter((c) => c.type === "rent").length})
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search car, brand, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>

        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-4">Car Image</th>
                  <th className="p-4">Model & Variant</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Quick Status Toggle</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredCars.map((car) => (
                  <tr key={car.id} className="hover:bg-slate-50 transition-colors">
                    
                    <td className="p-4">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover" />
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-slate-900 text-sm font-heading">
                        {car.brand} {car.model}
                      </div>
                      <div className="text-[11px] text-slate-500 font-semibold">
                        {car.year} • {car.fuelType} • {car.transmission}
                      </div>
                    </td>

                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${car.type === "buy" ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                        {car.type === "buy" ? "FOR SALE" : "SELF-DRIVE"}
                      </span>
                    </td>

                    <td className="p-4 font-mono font-bold text-indigo-700 text-sm">
                      {car.type === "buy"
                        ? `₹ ${(car.price / 100000).toFixed(2)} L`
                        : `₹ ${car.price}/day`}
                    </td>

                    <td className="p-4 text-slate-700 font-semibold">{car.location}</td>

                    <td className="p-4">
                      <select
                        value={car.status}
                        onChange={(e) => handleStatusChange(car.id, e.target.value as CarStatus)}
                        className="bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-xl px-2.5 py-1.5 font-bold focus:border-indigo-600 focus:outline-none cursor-pointer"
                      >
                        <option value="available">Available</option>
                        <option value="sold">Sold</option>
                        <option value="booked">Booked</option>
                        <option value="out_of_stock">Out of Stock</option>
                      </select>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/inventory/edit/${car.id}`}
                          className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                          title="Edit Car"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => setDeleteConfirmId(car.id)}
                          className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                          title="Delete Car"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 font-heading">
              Confirm Delete Vehicle?
            </h3>
            
            <p className="text-xs text-slate-600">
              This action will remove the vehicle from local storage and public listings permanently.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteConfirm}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-500 shadow-sm"
              >
                Delete Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
