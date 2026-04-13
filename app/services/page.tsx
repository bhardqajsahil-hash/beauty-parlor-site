import { QuickServicePicker } from "@/components/quick-service-picker";

export const metadata = {
  title: "Beauty Services"
};

export default function ServicesPage() {
  return (
    <div className="space-y-6 pt-2">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase text-gold">Services</p>
        <h1 className="font-display text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
          Beauty and tailoring services in Zirakpur.
        </h1>
        <p className="max-w-xl text-sm leading-6 text-graphite">
          Choose the services you want, then confirm your booking in WhatsApp with one clean handoff.
        </p>
      </div>
      <QuickServicePicker />
    </div>
  );
}
