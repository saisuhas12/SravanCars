import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Lock, User, AlertCircle, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../store/useAdminStore";

export const AdminLoginPage: React.FC = () => {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("sravan@123");
  const [errorMsg, setErrorMsg] = useState("");
  
  const { login } = useAdminStore();
  const navigate = useNavigate();

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const success = login(username, password);
    if (success) {
      toast.success("Admin login successful!");
      navigate("/admin/dashboard");
    } else {
      setErrorMsg("Invalid admin credentials. Use username: admin and pass: sravan@123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 font-heading">
            Admin Authentication
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Sravan Cars Management Console
          </p>
        </div>

        {/* Demo notice */}
        <div className="p-3.5 bg-indigo-50 border border-indigo-200 rounded-2xl text-indigo-900 text-xs space-y-1">
          <p className="font-bold flex items-center gap-1 text-indigo-700">
            <Shield className="w-3.5 h-3.5" /> Demo Login Credentials:
          </p>
          <div className="font-mono text-[11px] text-slate-700 font-semibold">
            Username: <strong className="text-slate-900">admin</strong> • Password: <strong className="text-slate-900">sravan@123</strong>
          </div>
        </div>

        {/* Error banner */}
        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Username</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-extrabold text-sm hover:bg-indigo-500 transition-colors shadow-md shadow-indigo-600/20"
          >
            Authenticate & Access Panel
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link to="/" className="text-xs text-slate-500 hover:text-slate-900 font-semibold inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Public Website
          </Link>
        </div>

      </div>
    </div>
  );
};
