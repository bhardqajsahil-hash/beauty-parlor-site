"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Trash2, X } from "lucide-react";
import { useBooking } from "@/components/booking-provider";
import { buildWhatsAppBookingUrl } from "@/lib/booking";

type BookingBottomSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BookingBottomSheet({ open, onOpenChange }: BookingBottomSheetProps) {
  const { selectedServices, removeService, clearServices } = useBooking();
  const whatsAppUrl = buildWhatsAppBookingUrl(selectedServices);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onOpenChange, open]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close booking sheet"
            className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-md"
            onClick={() => onOpenChange(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-sheet-title"
            className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[88vh] max-w-xl overflow-hidden rounded-t-[2rem] border border-porcelain/70 bg-porcelain/94 shadow-sheet backdrop-blur-xl"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 330, damping: 34 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 650) {
                onOpenChange(false);
              }
            }}
          >
            <div className="flex justify-center pt-3">
              <div className="h-1 w-10 rounded bg-line" />
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase text-gold">WhatsApp booking</p>
                <h2 id="booking-sheet-title" className="text-xl font-semibold text-charcoal">
                  Confirm your visit
                </h2>
                <p className="text-sm leading-6 text-graphite">Your services will open in WhatsApp with a ready message.</p>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => onOpenChange(false)}
                className="rounded-2xl border border-line bg-pearl p-2 text-charcoal transition hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[42vh] overflow-y-auto px-5 py-4">
              {selectedServices.length > 0 ? (
                <ul className="space-y-3">
                  {selectedServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-pearl px-3 py-3 shadow-card"
                    >
                      <div>
                        <p className="text-sm font-semibold text-charcoal">{service.title}</p>
                        {service.price ? <p className="mt-1 text-xs text-graphite">{service.price}</p> : null}
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${service.title}`}
                        onClick={() => removeService(service.id)}
                        className="rounded-2xl p-2 text-graphite transition hover:bg-mist hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <Trash2 size={17} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-2xl border border-dashed border-line bg-pearl px-4 py-5">
                  <p className="text-sm font-semibold text-charcoal">No services selected yet</p>
                  <p className="mt-2 text-sm leading-6 text-graphite">
                    You can still start a WhatsApp booking and share your preferred service in chat.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-line bg-porcelain/90 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl">
              <div className="grid grid-cols-[0.85fr_1.15fr] gap-3">
                <button
                  type="button"
                  onClick={clearServices}
                  className="rounded-2xl border border-line bg-pearl px-3 py-3 text-sm font-bold text-charcoal transition hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Clear
                </button>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-charcoal px-3 py-3 text-sm font-semibold text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-porcelain"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Confirm via WhatsApp
                </a>
              </div>
            </div>
          </motion.section>
        </>
      ) : null}
    </AnimatePresence>
  );
}
