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
    default: "BAL GOPAL Beauty Parlour | Zirakpur, Chandigarh",
    template: "%s | BAL GOPAL Beauty Parlour"
  },
  description:
    "Book premium beauty services, bridal makeup, facials, waxing, smoothing, stitching, and alterations at BAL GOPAL Beauty Parlour in Zirakpur, Chandigarh.",
  keywords: [
    "BAL GOPAL Beauty Parlour",
    "beauty parlour Zirakpur",
    "salon in Chandigarh",
    "bridal makeup Zirakpur",
    "facial Zirakpur",
    "tailoring services Zirakpur",
    "stitching alterations Chandigarh"
  ],
  openGraph: {
    title: "BAL GOPAL Beauty Parlour",
    description:
      "Premium beauty and tailoring services in Zirakpur, Chandigarh.",
    url: siteUrl,
    siteName: "BAL GOPAL Beauty Parlour",
    locale: "en_IN",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0B0B0B"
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
