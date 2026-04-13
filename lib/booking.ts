export type BookingService = {
  id: string;
  title: string;
  price?: string;
};

const salonName = "The Glow Room Hamirpur";
const fallbackPhoneNumber = "919876543210";

function sanitizePhoneNumber(phoneNumber: string) {
  return phoneNumber.replace(/[^\d]/g, "");
}

function formatServicesForMessage(services: BookingService[]) {
  if (services.length === 0) {
    return "a beauty appointment";
  }

  const serviceNames = services.map((service) => {
    return service.price ? `${service.title} (${service.price})` : service.title;
  });

  if (serviceNames.length === 1) {
    return serviceNames[0];
  }

  return `${serviceNames.slice(0, -1).join(", ")} and ${serviceNames[serviceNames.length - 1]}`;
}

export function buildWhatsAppBookingUrl(services: BookingService[]) {
  const phoneNumber = sanitizePhoneNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? fallbackPhoneNumber);
  const serviceText = formatServicesForMessage(services);
  const message = `Hi, I am interested in booking ${serviceText} at ${salonName}, Hamirpur. My preferred date and time is:`;

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
