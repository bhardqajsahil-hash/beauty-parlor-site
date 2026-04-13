"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";
import { BookingBottomSheet } from "@/components/booking-bottom-sheet";
import { useBooking } from "@/components/booking-provider";

export function StickyBookingCta() {
  const { selectedServices, isBookingSheetOpen, openBookingSheet, setBookingSheetOpen } = useBooking();
  const count = selectedServices.length;

  return (
    <>
      <motion.button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isBookingSheetOpen}
        onClick={openBookingSheet}
        className="fixed bottom-[6.25rem] right-4 z-40 flex items-center gap-2 rounded-lg border border-porcelain/10 bg-charcoal/95 px-4 py-3 text-sm font-bold text-porcelain shadow-float outline-none backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-black focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-porcelain md:bottom-6 md:right-6"
        whileTap={{ scale: 0.97 }}
      >
        <CalendarCheck size={18} aria-hidden="true" />
        <span>Book Now</span>
        {count > 0 ? (
          <span className="grid min-w-5 place-items-center rounded bg-gold px-1.5 py-0.5 text-xs text-charcoal">
            {count}
          </span>
        ) : null}
      </motion.button>

      <BookingBottomSheet open={isBookingSheetOpen} onOpenChange={setBookingSheetOpen} />
    </>
  );
}
