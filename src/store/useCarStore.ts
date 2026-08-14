import { create } from "zustand";
import type { Car, CarStatus } from "../types/car";
import { initialCars } from "../data/mockCars";

const LOCAL_STORAGE_KEY = "sravan_cars_inventory_v1";

const loadInitialCars = (): Car[] => {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to load cars from localStorage", err);
  }
  // Fallback to seed data and persist it
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialCars));
  return initialCars;
};

interface CarStore {
  cars: Car[];
  addCar: (newCar: Omit<Car, "id" | "createdAt">) => Car;
  updateCar: (id: string, carData: Partial<Car>) => void;
  deleteCar: (id: string) => void;
  updateCarStatus: (id: string, status: CarStatus) => void;
  resetToDefaultData: () => void;
  getCarById: (id: string) => Car | undefined;
}

export const useCarStore = create<CarStore>((set, get) => ({
  cars: loadInitialCars(),

  addCar: (newCarData) => {
    const id = `${newCarData.type}-${Date.now()}`;
    const newCar: Car = {
      ...newCarData,
      id,
      createdAt: new Date().toISOString()
    };
    
    set((state) => {
      const updated = [newCar, ...state.cars];
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return { cars: updated };
    });

    return newCar;
  },

  updateCar: (id, carData) => {
    set((state) => {
      const updated = state.cars.map((car) =>
        car.id === id ? { ...car, ...carData } : car
      );
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return { cars: updated };
    });
  },

  deleteCar: (id) => {
    set((state) => {
      const updated = state.cars.filter((car) => car.id !== id);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return { cars: updated };
    });
  },

  updateCarStatus: (id, status) => {
    set((state) => {
      const updated = state.cars.map((car) =>
        car.id === id ? { ...car, status } : car
      );
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return { cars: updated };
    });
  },

  resetToDefaultData: () => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialCars));
    set({ cars: initialCars });
  },

  getCarById: (id) => {
    return get().cars.find((car) => car.id === id);
  }
}));
