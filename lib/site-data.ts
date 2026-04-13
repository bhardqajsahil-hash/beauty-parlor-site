import type { BookingService } from "@/lib/booking";

export const heroImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=90";

export const beautyServices: Array<BookingService & { image: string; eyebrow: string }> = [
  {
    id: "radiance-facial",
    title: "Radiance Facial",
    price: "Rs 1,499",
    eyebrow: "Facial",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=88"
  },
  {
    id: "party-makeup",
    title: "Party Makeup",
    price: "Rs 2,999",
    eyebrow: "Makeup",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=86"
  },
  {
    id: "hair-smoothing",
    title: "Hair Smoothing",
    price: "Rs 4,999",
    eyebrow: "Smoothing",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=88"
  },
  {
    id: "full-waxing",
    title: "Full Waxing",
    price: "Rs 1,199",
    eyebrow: "Waxing",
    image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=88"
  }
];

export const tailoringServices: Array<BookingService & { image: string; eyebrow: string }> = [
  {
    id: "custom-stitching",
    title: "Custom Stitching",
    price: "From Rs 699",
    eyebrow: "Tailoring",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=88"
  },
  {
    id: "alterations-fit",
    title: "Alterations & Fit",
    price: "From Rs 199",
    eyebrow: "Alterations",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=88"
  }
];

export const pricingPlans: Array<BookingService & { detail: string }> = [
  {
    id: "daily-glow",
    title: "Daily Glow",
    price: "Rs 999",
    detail: "Clean-up, brows, light finishing"
  },
  {
    id: "occasion-ready",
    title: "Occasion Ready",
    price: "Rs 3,999",
    detail: "Makeup, hair styling, graceful finish"
  },
  {
    id: "beauty-tailor",
    title: "Beauty + Tailor",
    price: "Custom",
    detail: "Salon service with stitching or alteration"
  }
];

export const testimonials = [
  {
    name: "Simran Kaur",
    rating: 5,
    text: "The makeup was elegant and long-lasting. The whole experience felt peaceful and premium."
  },
  {
    name: "Neha Sharma",
    rating: 5,
    text: "Loved the facial and waxing service. Clean work, soft finish, and very polite staff."
  },
  {
    name: "Pooja Verma",
    rating: 5,
    text: "My suit alteration was perfect, and I booked a party makeup session right after."
  }
];

export const services = [...beautyServices, ...tailoringServices];
