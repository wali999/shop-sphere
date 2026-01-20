import { FaTruck, FaShieldAlt, FaStar } from "react-icons/fa";

export default function FeaturesSection() {
    return (
        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Why Choose Us
                    </h2>
                    <p className="text-gray-600 mt-2">
                        We provide the best experience for online shopping
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="p-6 border shadow-md rounded-lg text-center">
                        <FaTruck className="text-4xl mx-auto text-black mb-4" />
                        <h3 className="text-xl text-gray-400 font-semibold">Fast Delivery</h3>
                        <p className="text-gray-600 mt-2">
                            Quick and reliable delivery right to your doorstep.
                        </p>
                    </div>

                    <div className="p-6 border  shadow-md rounded-lg text-center">
                        <FaShieldAlt className="text-4xl mx-auto text-black mb-4" />
                        <h3 className="text-xl text-gray-400 font-semibold">Secure Payments</h3>
                        <p className="text-gray-600 mt-2">
                            100% secure payment methods with full data protection.
                        </p>
                    </div>

                    <div className="p-6 border  shadow-md rounded-lg text-center">
                        <FaStar className="text-4xl mx-auto text-black mb-4" />
                        <h3 className="text-xl text-gray-400 font-semibold">Top Quality</h3>
                        <p className="text-gray-600 mt-2">
                            High-quality products selected by trusted suppliers.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
