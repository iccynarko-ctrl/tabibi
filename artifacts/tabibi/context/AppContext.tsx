import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

import type { Appointment, Doctor, Hospital, Lab } from "@/constants/data";
import { MOCK_DOCTORS, MOCK_HOSPITALS, MOCK_LABS } from "@/constants/data";

interface UserProfile {
  firstName: string;
  lastName: string;
  age: string;
  phone: string;
  onboardingComplete: boolean;
}

interface Location {
  lat: number;
  lng: number;
  city: string;
  wilaya: string;
}

interface AppContextType {
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  location: Location | null;
  setLocation: (loc: Location) => void;
  appointments: Appointment[];
  addAppointment: (apt: Appointment) => void;
  cancelAppointment: (id: string) => void;
  doctors: Doctor[];
  hospitals: Hospital[];
  labs: Lab[];
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [location, setLocationState] = useState<Location | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredData();
  }, []);

  async function loadStoredData() {
    try {
      const [profileRaw, appointmentsRaw, favoritesRaw, locationRaw] = await Promise.all([
        AsyncStorage.getItem("userProfile"),
        AsyncStorage.getItem("appointments"),
        AsyncStorage.getItem("favorites"),
        AsyncStorage.getItem("location"),
      ]);
      if (profileRaw) setUserProfileState(JSON.parse(profileRaw));
      if (appointmentsRaw) setAppointments(JSON.parse(appointmentsRaw));
      if (favoritesRaw) setFavorites(JSON.parse(favoritesRaw));
      if (locationRaw) setLocationState(JSON.parse(locationRaw));
    } catch (e) {
    } finally {
      setIsLoading(false);
    }
  }

  async function setUserProfile(profile: UserProfile) {
    setUserProfileState(profile);
    await AsyncStorage.setItem("userProfile", JSON.stringify(profile));
  }

  async function setLocation(loc: Location) {
    setLocationState(loc);
    await AsyncStorage.setItem("location", JSON.stringify(loc));
  }

  async function addAppointment(apt: Appointment) {
    const updated = [...appointments, apt];
    setAppointments(updated);
    await AsyncStorage.setItem("appointments", JSON.stringify(updated));
  }

  async function cancelAppointment(id: string) {
    const updated = appointments.map((a) =>
      a.id === id ? { ...a, status: "cancelled" as const } : a
    );
    setAppointments(updated);
    await AsyncStorage.setItem("appointments", JSON.stringify(updated));
  }

  async function toggleFavorite(id: string) {
    const updated = favorites.includes(id)
      ? favorites.filter((f) => f !== id)
      : [...favorites, id];
    setFavorites(updated);
    await AsyncStorage.setItem("favorites", JSON.stringify(updated));
  }

  return (
    <AppContext.Provider
      value={{
        userProfile,
        setUserProfile,
        location,
        setLocation,
        appointments,
        addAppointment,
        cancelAppointment,
        doctors: MOCK_DOCTORS,
        hospitals: MOCK_HOSPITALS,
        labs: MOCK_LABS,
        favorites,
        toggleFavorite,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
