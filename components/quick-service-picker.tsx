"use client";

import { Check, Plus } from "lucide-react";
import { useBooking } from "@/components/booking-provider";
import { services } from "@/lib/site-data";

export function QuickServicePicker() {
  const { addService, isSelected } = useBooking();

  return (
    <section aria-labelledby="quick-services-title" className="space-y-4">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase text-gold">Popular picks</p>
        <h2 id="quick-services-title" className="text-2xl font-semibold leading-tight text-charcoal sm:text-3xl">
          Start with your service.
        </h2>
      </div>

      <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible">
        {services.map((service) => {
          const selected = isSelected(service.id);

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => addService(service)}
              className={[
                "min-w-[78%] snap-start overflow-hidden rounded-lg border text-left shadow-card transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-w-[45%] md:min-w-0",
                selected
                  ? "border-charcoal bg-charcoal text-porcelain"
                  : "border-line bg-porcelain text-charcoal hover:border-gold"
              ].join(" ")}
            >
              <span className="block h-44 bg-cover bg-center" style={{ backgroundImage: `url(${service.image})` }} />
              <span className="flex items-center justify-between gap-4 p-4">
                <span>
                  <span className={["block text-xs font-bold uppercase", selected ? "text-gold" : "text-gold"].join(" ")}>
                    {service.eyebrow}
                  </span>
                  <span className="mt-2 block text-lg font-semibold">{service.title}</span>
                  <span className={["mt-1 block text-sm", selected ? "text-porcelain/78" : "text-graphite"].join(" ")}>
                    {service.price}
                  </span>
                </span>
                <span
                  className={[
                    "grid size-9 shrink-0 place-items-center rounded-lg border",
                    selected ? "border-porcelain/30 bg-porcelain text-charcoal" : "border-line bg-pearl text-charcoal"
                  ].join(" ")}
                  aria-hidden="true"
                >
                  {selected ? <Check size={17} /> : <Plus size={17} />}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
