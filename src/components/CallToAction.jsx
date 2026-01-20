import Link from "next/link";

export default function CallToAction() {
    return (
        <section className="bg-black text-white py-16">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Ready to Explore Amazing Products?
                </h2>

                <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
                    Join thousands of customers who trust ShopSphere
                    for quality products and a smooth shopping experience.
                </p>

                <div className="mt-8 flex justify-center gap-4">
                    <Link
                        href="/items"
                        className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition"
                    >
                        Browse Items
                    </Link>

                    <Link
                        href="/login"
                        className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </section>
    );
}
