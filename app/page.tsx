export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold fancy-title leading-tight">
            Cozy mornings,
            <br />
            soft coffee moments.
          </h1>

          <p className="text-base leading-relaxed text-[#54453A]">
            A calm, minimal café serving gentle coffee, warm pastries,
            and a peaceful atmosphere.
          </p>

          <p className="text-sm text-[#7A685A]">
            やわらかな光と、静かなコーヒー時間をどうぞ。
          </p>
        </div>

        {/* NEW CAFE PHOTO */}
        <img
          src="https://images.pexels.com/photos/683039/pexels-photo-683039.jpeg"
          alt="Café interior"
          className="rounded-3xl shadow-md object-cover w-full h-64 md:h-72"
        />
      </section>

      {/* FEATURED SELECTIONS */}
      <section className="space-y-6">
        <h2 className="text-3xl fancy-title font-semibold">Featured Selections</h2>

        <div className="grid gap-6 md:grid-cols-3">

          {/* Latte */}
          <article className="bg-white rounded-2xl border border-[#DED6CC] shadow-sm overflow-hidden flex flex-col">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
              alt="Latte"
              className="h-32 w-full object-cover"
            />
            <div className="p-4 space-y-1">
              <h3 className="text-lg fancy-title">Signature Latte</h3>
              <p className="text-xs text-[#54453A]">Smooth and gentle milk foam.</p>
            </div>
          </article>

          {/* Croissant */}
          <article className="bg-white rounded-2xl border border-[#DED6CC] shadow-sm overflow-hidden flex flex-col">
            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
              alt="Croissant"
              className="h-32 w-full object-cover"
            />
            <div className="p-4 space-y-1">
              <h3 className="text-lg fancy-title">Morning Croissant</h3>
              <p className="text-xs text-[#54453A]">Fresh every morning.</p>
            </div>
          </article>

          {/* Slow Brew */}
          <article className="bg-white rounded-2xl border border-[#DED6CC] shadow-sm overflow-hidden flex flex-col">
            <img
              src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80"
              alt="Pour over"
              className="h-32 w-full object-cover"
            />
            <div className="p-4 space-y-1">
              <h3 className="text-lg fancy-title">Slow Brew</h3>
              <p className="text-xs text-[#54453A]">A calm pour-over moment.</p>
            </div>
          </article>

        </div>
      </section>
    </>
  );
}