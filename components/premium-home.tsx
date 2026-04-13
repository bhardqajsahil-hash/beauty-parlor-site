"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Feather, Quote, Sparkles, Star } from "lucide-react";
import { useBooking } from "@/components/booking-provider";
import { beautyServices, heroImage, pricingPlans, tailoringServices, testimonials } from "@/lib/site-data";

const whatsappAppointmentUrl =
  "https://wa.me/918289099723?text=Hi%20I%20want%20to%20book%20an%20appointment";

export function PremiumHome() {
  const { addService, isSelected } = useBooking();

  return (
    <div className="space-y-14 pb-8">
      <section className="relative -mx-4 min-h-[92svh] overflow-hidden border-b border-line sm:-mx-6 md:mx-0 md:min-h-[86vh] md:rounded-[2rem] md:border">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,11,0.18),rgba(11,11,11,0.86))]" />
        <div className="absolute right-5 top-8 rounded-full border border-gold/25 bg-black/20 p-3 text-gold backdrop-blur-xl md:right-10 md:top-10">
          <Feather size={22} aria-hidden="true" />
        </div>

        <div className="relative flex min-h-[92svh] flex-col justify-end px-5 pb-10 pt-24 text-white md:min-h-[86vh] md:px-10 md:pb-14">
          <motion.p
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-2xl border border-gold/30 bg-white/10 px-3 py-2 text-xs font-semibold uppercase text-gold backdrop-blur-xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Sparkles size={15} aria-hidden="true" />
            Zirakpur, Chandigarh
          </motion.p>

          <motion.h1
            className="max-w-3xl font-display text-5xl font-semibold leading-[0.95] sm:text-6xl md:text-7xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            BAL GOPAL Beauty Parlour
          </motion.h1>

          <motion.h2
            className="mt-4 max-w-3xl text-2xl font-semibold tracking-wide text-gold sm:text-3xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            Grace • Beauty • Perfection
          </motion.h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/82">
            Premium beauty and tailoring services with a calm, graceful Bal Gopal touch.
          </p>

          <motion.div
            className="mt-7 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <a
              href={whatsappAppointmentUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold px-5 py-4 text-sm font-bold text-charcoal shadow-float transition hover:-translate-y-0.5 hover:bg-[#D8BB7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishna"
            >
              Book Appointment
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/10 px-5 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              View Services
            </a>
          </motion.div>
        </div>
      </section>

      <section id="services" className="space-y-5">
        <SectionHeader eyebrow="Beauty Services" title="Salon rituals with a graceful finish." />
        <ServiceGrid items={beautyServices} />
      </section>

      <section className="space-y-5">
        <SectionHeader eyebrow="Tailoring Services" title="Perfect fits for every occasion." />
        <ServiceGrid items={tailoringServices} />
      </section>

      <section className="space-y-5">
        <SectionHeader eyebrow="Pricing" title="Premium packages without friction." />
        <div className="grid gap-4 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => addService(plan)}
              className="group rounded-2xl border border-line bg-cloud/80 p-5 text-left shadow-card backdrop-blur-xl transition hover:-translate-y-1 hover:border-gold hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <p className="text-sm font-semibold text-gold">{plan.price}</p>
              <h3 className="mt-3 text-2xl font-semibold text-charcoal">{plan.title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite">{plan.detail}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-charcoal">
                Add package
                <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <SectionHeader eyebrow="Reviews" title="Trusted by women across Zirakpur." />
        <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
          {testimonials.map((review) => (
            <article
              key={review.name}
              className="min-w-[82%] snap-start rounded-2xl border border-line bg-cloud/80 p-5 shadow-card backdrop-blur-xl sm:min-w-[48%] md:min-w-0"
            >
              <Quote size={24} className="text-krishna" aria-hidden="true" />
              <div className="mt-4 flex gap-1 text-gold">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-graphite">{review.text}</p>
              <p className="mt-5 text-sm font-bold text-charcoal">{review.name}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ServiceGrid({ items }: { items: typeof beautyServices }) {
  const { addService, isSelected } = useBooking();

  return (
    <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
      {items.map((service) => {
            const selected = isSelected(service.id);

            return (
              <article
                key={service.id}
                className="min-w-[78%] snap-start overflow-hidden rounded-2xl border border-line bg-cloud/85 shadow-card backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-float sm:min-w-[45%] md:min-w-0"
              >
                <div
                  className="h-60 bg-cover bg-center"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className="space-y-4 p-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-gold">{service.eyebrow}</p>
                    <h3 className="mt-2 text-xl font-semibold text-charcoal">{service.title}</h3>
                    <p className="mt-1 text-sm text-graphite">{service.price}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addService(service)}
                    className={[
                      "inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                      selected ? "bg-charcoal text-porcelain" : "bg-pearl text-charcoal hover:bg-mist"
                    ].join(" ")}
                  >
                    {selected ? <Check size={17} aria-hidden="true" /> : <Sparkles size={17} aria-hidden="true" />}
                    {selected ? "Selected" : "Add"}
                  </button>
                </div>
              </article>
            );
          })}
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-bold uppercase text-gold">{eyebrow}</p>
      <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-charcoal sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
