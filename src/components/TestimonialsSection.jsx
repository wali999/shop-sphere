export default function TestimonialsSection() {
    const testimonials = [
        {
            name: "Rahim Ahmed",
            role: "Tech Enthusiast",
            comment:
                "Amazing product quality and fast delivery. I’m really satisfied with my purchase!"
        },
        {
            name: "Sarah Khan",
            role: "Online Shopper",
            comment:
                "Great prices and excellent customer support. Highly recommended."
        },
        {
            name: "John Smith",
            role: "Gadget Reviewer",
            comment:
                "One of the best platforms to buy tech products online. Smooth experience."
        }
    ];

    return (
        <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        What Our Customers Say
                    </h2>
                    <p className="text-gray-600 mt-2">
                        Trusted by thousands of happy customers
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((t, index) => (
                        <div
                            key={index}
                            className="p-6 border rounded-lg shadow-md"
                        >
                            <p className="text-gray-600 mb-4">
                                “{t.comment}”
                            </p>
                            <h4 className="font-semibold text-gray-400">{t.name}</h4>
                            <span className="text-sm text-gray-600">{t.role}</span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
