import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Shared Components
import { Navbar } from "./components/common/Navbar";
import { Footer } from "./components/common/Footer";
import { FloatingContact } from "./components/common/FloatingContact";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";

// Pages
import { LandingPage } from "./pages/LandingPage";
import { BuyListingPage } from "./pages/BuyListingPage";
import { BuyDetailPage } from "./pages/BuyDetailPage";
import { RentListingPage } from "./pages/RentListingPage";
import { RentDetailPage } from "./pages/RentDetailPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { AdminInventoryPage } from "./pages/AdminInventoryPage";
import { AdminFormPage } from "./pages/AdminFormPage";

// ScrollToTop Helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      
      {/* Toast Notification Provider */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#ffffff",
            color: "#0f172a",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            fontSize: "13px",
            fontWeight: "600",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
          }
        }}
      />

      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content View */}
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/buy" element={<BuyListingPage />} />
            <Route path="/buy/:carId" element={<BuyDetailPage />} />
            <Route path="/rent" element={<RentListingPage />} />
            <Route path="/rent/:carId" element={<RentDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Admin Login */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/inventory" element={<AdminInventoryPage />} />
              <Route path="/admin/inventory/add" element={<AdminFormPage />} />
              <Route path="/admin/inventory/edit/:id" element={<AdminFormPage />} />
            </Route>

            {/* Fallback redirect */}
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </main>

        {/* Floating Quick WhatsApp / Phone Actions */}
        <FloatingContact />

        {/* Shared Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
