import ItemCard from "@/components/ItemCard";

export default async function PopularItems() {
    const res = await fetch("https://nextjs-server-self.vercel.app/items", {
        cache: "no-store",
    });

    if (!res.ok) {
        return null;
    }

    const items = await res.json();
    const popularItems = items.slice(0, 6);

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">
            {/* Section Header */}
            <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold text-white">
                    Popular Items
                </h2>
                <p className="text-gray-600 mt-2">
                    Explore some of our most popular products
                </p>
            </div>

            {/* Cards */}
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {popularItems.map(item => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
}
