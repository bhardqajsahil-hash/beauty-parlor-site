"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BookingBottomSheet } from "@/components/booking-bottom-sheet";
import { useBooking } from "@/components/booking-provider";

const whatsappAppointmentUrl =
  "https://wa.me/918289099723?text=Hi%20I%20want%20to%20book%20an%20appointment";

export function StickyBookingCta() {
  const { selectedServices, isBookingSheetOpen, openBookingSheet, setBookingSheetOpen } = useBooking();
  const count = selectedServices.length;

  return (
    <>
      {count > 0 ? (
        <motion.button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={isBookingSheetOpen}
          onClick={openBookingSheet}
          className="fixed bottom-[6.25rem] right-4 z-40 flex items-center gap-2 rounded-2xl border border-gold/25 bg-charcoal/95 px-4 py-3 text-sm font-bold text-white shadow-float outline-none backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-black focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-porcelain md:bottom-6 md:right-6"
          whileTap={{ scale: 0.97 }}
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>Book Selected</span>
          <span className="grid min-w-5 place-items-center rounded bg-gold px-1.5 py-0.5 text-xs text-charcoal">
            {count}
          </span>
        </motion.button>
      ) : (
        <motion.a
          href={whatsappAppointmentUrl}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-[6.25rem] right-4 z-40 flex items-center gap-2 rounded-2xl border border-gold/25 bg-charcoal/95 px-4 py-3 text-sm font-bold text-white shadow-float outline-none backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-black focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-porcelain md:bottom-6 md:right-6"
          aria-label="Book appointment on WhatsApp"
          whileTap={{ scale: 0.97 }}
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>
      )}

      <BookingBottomSheet open={isBookingSheetOpen} onOpenChange={setBookingSheetOpen} />
    </>
  );
}
