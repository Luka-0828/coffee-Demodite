type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
};

async function getMenu(): Promise<Recipe[]> {
  const res = await fetch("https://dummyjson.com/recipes?limit=9", {
    cache: "no-store",
  });
  const data: any = await res.json();
  return data.recipes;
}

const menuImages = [
  "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
  "https://images.pexels.com/photos/13294537/pexels-photo-13294537.jpeg",
  "https://images.pexels.com/photos/34831922/pexels-photo-34831922.jpeg",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80",
  "https://images.pexels.com/photos/5836630/pexels-photo-5836630.jpeg",
  "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=800&q=80",
];

export default async function MenuPage() {
  const menu = await getMenu();

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-4xl fancy-title font-bold">Menu</h1>
        <p className="text-sm text-[#54453A]">
          Sample items loaded from a public API (dummyjson.com) and styled as a
          warm café menu.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {menu.map((item, index) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-[#DED6CC] shadow-sm overflow-hidden flex flex-col"
          >
            <img
              src={menuImages[index % menuImages.length]}
              alt={item.name}
              className="h-32 w-full object-cover"
            />
            <div className="p-4 space-y-1">
              <h2 className="text-lg fancy-title">{item.name}</h2>
              <p className="text-[11px] text-[#54453A]">
                {item.cuisine} · {item.difficulty}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}