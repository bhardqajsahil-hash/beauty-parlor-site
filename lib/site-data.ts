import type { BookingService } from "@/lib/booking";

export const heroImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=88";

export const services: Array<BookingService & { image: string; eyebrow: string }> = [
  {
    id: "bridal-signature",
    title: "Bridal Signature",
    price: "Rs 8,999",
    eyebrow: "Makeup",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=86"
  },
  {
    id: "skin-glow-ritual",
    title: "Skin Glow Ritual",
    price: "Rs 2,499",
    eyebrow: "Skincare",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=86"
  },
  {
    id: "hair-polish",
    title: "Hair Polish Finish",
    price: "Rs 1,799",
    eyebrow: "Hair styling",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=86"
  },
  {
    id: "salon-day",
    title: "Salon Day Edit",
    price: "Rs 3,299",
    eyebrow: "Interior",
    image: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=86"
  }
];

export const pricingPlans: Array<BookingService & { detail: string }> = [
  {
    id: "express-polish",
    title: "Express Polish",
    price: "Rs 999",
    detail: "Brows, clean-up, soft finish"
  },
  {
    id: "event-glow",
    title: "Event Glow",
    price: "Rs 3,999",
    detail: "Skin prep, hair, soft glam"
  },
  {
    id: "bridal-day",
    title: "Bridal Day",
    price: "Rs 14,999",
    detail: "Trial-led makeup, hair, draping"
  }
];

export const testimonials = [
  {
    name: "Aarushi",
    text: "My bridal trial felt calm, thoughtful, and premium. The finish stayed beautiful through the whole function."
  },
  {
    name: "Mehak",
    text: "The facial glow was visible the same day. Clean space, soft touch, and no rushed feeling."
  },
  {
    name: "Nidhi",
    text: "Booking on WhatsApp was quick, and the service felt personal from the first message."
  }
];
