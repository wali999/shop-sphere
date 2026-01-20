export default function ItemDetailsCard({ item }) {
    return (
        <div className="max-w-4xl mx-auto border rounded-lg shadow-lg overflow-hidden">
            <img
                src={item.image}
                alt={item.name}
                className="w-full h-96 object-cover"
            />

            <div className="p-6 space-y-4">
                <h1 className="text-3xl font-bold">{item.name}</h1>

                <p className="text-gray-700 text-lg">
                    {item.description}
                </p>

                <p className="text-2xl font-semibold text-green-600">
                    ${item.price}
                </p>
            </div>
        </div>
    );
}
