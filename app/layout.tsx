import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamirpur-beauty-parlor.vercel.app";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Glow Room Hamirpur | Premium Beauty Parlor in Himachal Pradesh",
    template: "%s | The Glow Room Hamirpur"
  },
  description:
    "Book bridal makeup, facials, hair care, nails, and glow rituals at The Glow Room, a premium beauty parlor in Hamirpur, Himachal Pradesh.",
  keywords: [
    "beauty parlor Hamirpur",
    "salon in Hamirpur Himachal Pradesh",
    "bridal makeup Hamirpur",
    "facial Hamirpur",
    "hair spa Hamirpur",
    "beauty services Hamirpur HP"
  ],
  openGraph: {
    title: "The Glow Room Hamirpur",
    description:
      "Premium bridal makeup, facials, hair care, nails, and beauty rituals in Hamirpur, Himachal Pradesh.",
    url: siteUrl,
    siteName: "The Glow Room Hamirpur",
    locale: "en_IN",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBFCFB"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
