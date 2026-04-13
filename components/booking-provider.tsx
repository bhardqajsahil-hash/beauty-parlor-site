"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { BookingService } from "@/lib/booking";

type BookingContextValue = {
  selectedServices: BookingService[];
  isBookingSheetOpen: boolean;
  addService: (service: BookingService) => void;
  removeService: (serviceId: string) => void;
  clearServices: () => void;
  isSelected: (serviceId: string) => boolean;
  openBookingSheet: () => void;
  closeBookingSheet: () => void;
  setBookingSheetOpen: (open: boolean) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [selectedServices, setSelectedServices] = useState<BookingService[]>([]);
  const [isBookingSheetOpen, setBookingSheetOpen] = useState(false);

  const addService = useCallback((service: BookingService) => {
    setSelectedServices((current) => {
      if (current.some((item) => item.id === service.id)) {
        return current;
      }

      return [...current, service];
    });
  }, []);

  const removeService = useCallback((serviceId: string) => {
    setSelectedServices((current) => current.filter((service) => service.id !== serviceId));
  }, []);

  const clearServices = useCallback(() => {
    setSelectedServices([]);
  }, []);

  const isSelected = useCallback(
    (serviceId: string) => selectedServices.some((service) => service.id === serviceId),
    [selectedServices]
  );

  const openBookingSheet = useCallback(() => {
    setBookingSheetOpen(true);
  }, []);

  const closeBookingSheet = useCallback(() => {
    setBookingSheetOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      selectedServices,
      isBookingSheetOpen,
      addService,
      removeService,
      clearServices,
      isSelected,
      openBookingSheet,
      closeBookingSheet,
      setBookingSheetOpen
    }),
    [
      addService,
      clearServices,
      closeBookingSheet,
      isBookingSheetOpen,
      isSelected,
      openBookingSheet,
      removeService,
      selectedServices
    ]
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }

  return context;
}
