import ItemDetailsCard from "@/components/ItemDetailsCard";

export default async function ItemDetails({ params }) {
    const { id } = await params; // ✅ FIX

    const res = await fetch(
        `https://nextjs-server-self.vercel.app/items/${id}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        return (
            <div className="text-center mt-20 text-red-600">
                Item not found
            </div>
        );
    }

    const item = await res.json();

    return (
        <section className="px-4 py-10">
            <ItemDetailsCard item={item} />
        </section>
    );
}
