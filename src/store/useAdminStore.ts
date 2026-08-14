import { create } from "zustand";

const ADMIN_AUTH_KEY = "sravan_admin_authenticated";

interface AdminStore {
  isAuthenticated: boolean;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
}

export const useAdminStore = create<AdminStore>((set) => ({
  isAuthenticated: localStorage.getItem(ADMIN_AUTH_KEY) === "true",

  login: (username, pass) => {
    // DEMO MOCK — replace with real auth API in production
    if (username.trim() === "admin" && pass.trim() === "sravan@123") {
      localStorage.setItem(ADMIN_AUTH_KEY, "true");
      set({ isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(ADMIN_AUTH_KEY);
    set({ isAuthenticated: false });
  }
}));
