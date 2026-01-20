import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">

                {/* Company Info */}
                <div>
                    <h3 className="text-2xl font-bold text-white">ShopSphere</h3>
                    <p className="mt-3 text-sm text-gray-400">
                        ShopSphere is your trusted platform for discovering
                        high-quality products at the best prices.
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        Quick Links
                    </h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/" className="hover:text-white">Home</Link></li>
                        <li><Link href="/items" className="hover:text-white">Items</Link></li>
                        <li><Link href="/login" className="hover:text-white">Login</Link></li>
                    </ul>
                </div>

                {/* Social Links */}
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">
                        Follow Us
                    </h4>
                    <div className="flex gap-4 text-xl">
                        <a href="#" className="hover:text-white"><FaFacebook /></a>
                        <a href="#" className="hover:text-white"><FaTwitter /></a>
                        <a href="#" className="hover:text-white"><FaLinkedin /></a>
                        <a href="#" className="hover:text-white"><FaGithub /></a>
                    </div>
                </div>

            </div>

            <div className="border-t border-gray-700 text-center py-4 text-sm">
                © {new Date().getFullYear()} ShopSphere. All rights reserved.
            </div>
        </footer>
    );
}
