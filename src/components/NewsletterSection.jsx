export default function NewsletterSection() {
    return (
        <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 text-center">

                <h2 className="text-3xl font-bold text-gray-900">
                    Subscribe to Our Newsletter
                </h2>

                <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                    Get the latest updates, new arrivals, and exclusive offers
                    delivered straight to your inbox.
                </p>

                <form className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="px-4 py-3 border border-gray-300 text-gray-400 rounded-lg w-full sm:w-80 focus:outline-none"
                    />

                    <button
                        type="button"
                        className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
                    >
                        Subscribe
                    </button>
                </form>

            </div>
        </section>
    );
}
