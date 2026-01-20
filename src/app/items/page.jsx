import ItemCard from "@/components/ItemCard";

export default async function Items() {
    const res = await fetch("https://nextjs-server-self.vercel.app/items", {
        cache: "no-store"
    });

    if (!res.ok) {
        throw new Error("Failed to fetch items");
    }

    const items = await res.json();


    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-8">All Items</h1>

            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {items.map(item => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>
        </section>
    );
}
