export const metadata = {
  title: "Gallery"
};

export default function GalleryPage() {
  return (
    <div className="space-y-6 pt-2">
      <p className="text-xs font-semibold uppercase text-gold">Gallery</p>
      <h1 className="font-display text-4xl font-semibold leading-tight text-charcoal sm:text-5xl">
        Bridal moments, transformations, and salon details.
      </h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=86",
          "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=86",
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=86",
          "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=86"
        ].map((image) => (
          <div
            key={image}
            className="min-h-64 rounded-lg border border-line bg-cover bg-center shadow-card"
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
    </div>
  );
}
