export default function CategoriesSection() {
    const categories = [
        {
            name: "Electronics",
            image:
                "https://images.unsplash.com/photo-1518770660439-4636190af475"
        },
        {
            name: "Accessories",
            image:
                "https://images.unsplash.com/photo-1512496015851-a90fb38ba796"
        },
        {
            name: "Gaming",
            image:
                "https://images.unsplash.com/photo-1606813902912-58c2fdb44b66"
        },
        {
            name: "Smart Devices",
            image:
                "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
        }
    ];

    return (
        <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Shop by Category
                    </h2>
                    <p className="text-gray-600 mt-2">
                        Find products by popular categories
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="relative rounded-lg overflow-hidden shadow-md group"
                        >
                            <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-full h-48 object-cover group-hover:scale-105 transition"
                            />
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                <h3 className="text-white text-xl font-semibold">
                                    {cat.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
