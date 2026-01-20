import Link from "next/link";

export default function ItemCard({ item }) {
    return (
        <div className="border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
            />

            <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold">{item.name}</h3>

                <p className="text-sm text-gray-600 line-clamp-2">
                    {item.description}
                </p>

                <p className="text-green-600 font-bold">
                    ${item.price}
                </p>

                <Link
                    href={`/items/${item.id}`}
                    className="inline-block mt-2 text-sm text-blue-600 hover:underline"
                >
                    View Details →
                </Link>
            </div>
        </div>
    );
}
