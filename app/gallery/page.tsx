const galleryImages = [
  // Café Scene 1
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80",

  // Café Scene 2
  "https://images.pexels.com/photos/34862889/pexels-photo-34862889.jpeg",

  // Café Scene 3
  "https://images.pexels.com/photos/34858873/pexels-photo-34858873.jpeg",

  // keep your others:
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
  "https://images.pexels.com/photos/34848273/pexels-photo-34848273.jpeg",
  "",
];

export default function GalleryPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl fancy-title font-bold">Gallery</h1>

      <div className="grid gap-4 md:grid-cols-3">
        {galleryImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Café scene"
            className="rounded-2xl object-cover h-40 w-full"
          />
        ))}
      </div>
    </section>
  );
}