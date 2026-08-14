import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Car, Plus, List, LogOut, CheckCircle2, AlertTriangle, ShieldCheck, TrendingUp } from "lucide-react";
import { useCarStore } from "../store/useCarStore";
import { useAdminStore } from "../store/useAdminStore";
import { StatusBadge } from "../components/common/Badge";

export const AdminDashboardPage: React.FC = () => {
  const { cars } = useCarStore();
  const { logout } = useAdminStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const buyCars = cars.filter((c) => c.type === "buy");
  const rentCars = cars.filter((c) => c.type === "rent");

  const availableCarsCount = cars.filter((c) => c.status === "available").length;
  const soldOrBookedCount = cars.filter((c) => c.status === "sold" || c.status === "booked" || c.status === "out_of_stock").length;

  const totalBuyValuation = buyCars.reduce((sum, c) => sum + c.price, 0);

  const fuelBreakdown = {
    Petrol: cars.filter((c) => c.fuelType === "Petrol").length,
    Diesel: cars.filter((c) => c.fuelType === "Diesel").length,
    CNG: cars.filter((c) => c.fuelType === "CNG").length,
    Electric: cars.filter((c) => c.fuelType === "Electric").length,
  };

  const recentCars = [...cars]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" /> Fleetly SaaS Executive Portal
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 font-heading">
              Executive Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/inventory/add"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md hover:bg-emerald-500 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add New Car
            </Link>

            <Link
              to="/admin/inventory"
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <List className="w-4 h-4 text-indigo-600" /> Manage Inventory
            </Link>

            <button
              onClick={handleLogout}
              className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Inventory</span>
              <Car className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 font-heading">
              {cars.length} Vehicles
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              {buyCars.length} For Sale • {rentCars.length} Rental Fleet
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Active Available</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-emerald-600 font-heading">
              {availableCarsCount} Ready
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              Listed live on public website
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Sold / Booked</span>
              <AlertTriangle className="w-5 h-5 text-rose-500" />
            </div>
            <div className="text-3xl font-extrabold text-rose-600 font-heading">
              {soldOrBookedCount} Unavailable
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              Marked out of stock or reserved
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-bold uppercase tracking-wider">Buy Stock Value</span>
              <TrendingUp className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-3xl font-extrabold text-indigo-700 font-heading">
              ₹ {(totalBuyValuation / 100000).toFixed(1)} L
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              Combined value of used car stock
            </div>
          </div>

        </div>

        {/* Charts & Fuel Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 font-heading">Fleet Type & Status Distribution</h3>
            
            <div className="space-y-6 pt-2">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-700 font-bold">Used Cars for Sale ({buyCars.length})</span>
                  <span className="text-indigo-600 font-extrabold">{Math.round((buyCars.length / cars.length) * 100)}%</span>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: `${(buyCars.length / cars.length) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-700 font-bold">Self-Drive Rental Cars ({rentCars.length})</span>
                  <span className="text-emerald-600 font-extrabold">{Math.round((rentCars.length / cars.length) * 100)}%</span>
                </div>
                <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full transition-all duration-500"
                    style={{ width: `${(rentCars.length / cars.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 font-heading">Fuel Mix</h3>
            
            <div className="space-y-3 text-xs">
              {Object.entries(fuelBreakdown).map(([fuel, count]) => (
                <div key={fuel} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-slate-800">{fuel}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-extrabold border border-indigo-200">
                    {count} Cars
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Recently Added Vehicles Table */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 font-heading">Recently Added Inventory</h3>
            <Link to="/admin/inventory" className="text-xs text-indigo-600 font-bold hover:underline">
              View All Inventory →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
                <tr>
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Price</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {recentCars.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 font-bold text-slate-900">
                      {c.brand} {c.model} ({c.year})
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${c.type === "buy" ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                        {c.type}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-bold text-indigo-700">
                      {c.type === "buy" ? `₹ ${(c.price / 100000).toFixed(2)} L` : `₹ ${c.price}/day`}
                    </td>
                    <td className="p-3 text-slate-600 font-medium">{c.location}</td>
                    <td className="p-3">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
