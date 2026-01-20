import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

                {/* Left Content */}
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Discover Quality Products <br /> at the Best Price
                    </h1>

                    <p className="text-gray-600 text-lg">
                        Browse our curated collection of premium items.
                        From electronics to accessories, we bring you products
                        that combine quality, performance, and value.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            href="/items"
                            className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                        >
                            Browse Items
                        </Link>

                        <Link
                            href="/login"
                            className="px-6 py-3 border border-black text-black rounded-lg hover:bg-black hover:text-white transition"
                        >
                            Login
                        </Link>
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
                        alt="Products showcase"
                        className="rounded-xl shadow-lg w-full h-[420px] object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
