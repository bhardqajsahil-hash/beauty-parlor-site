"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { BookingProvider } from "@/components/booking-provider";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { StickyBookingCta } from "@/components/sticky-booking-cta";

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-porcelain text-charcoal">
        <header className="hidden border-b border-line/70 bg-porcelain/78 shadow-[0_10px_40px_rgba(13,13,15,0.06)] backdrop-blur-xl md:sticky md:top-0 md:z-30 md:block">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-charcoal">
              <span className="grid size-8 place-items-center rounded-lg bg-charcoal text-porcelain shadow-card">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              The Glow Room Hamirpur
            </Link>
            <div className="flex items-center gap-1">
              {desktopLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-graphite transition hover:bg-pearl hover:text-charcoal"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>

        <main className="mx-auto min-h-screen w-full max-w-6xl px-4 pb-32 pt-4 sm:px-6 md:pb-16 md:pt-8">
          {children}
        </main>

        <StickyBookingCta />
        <MobileBottomNav />
      </div>
    </BookingProvider>
  );
}
