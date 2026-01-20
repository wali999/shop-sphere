'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const router = useRouter();
    const { isLoggedIn, logout } = useAuth();

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
        router.push("/");
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <Link href="/" className="text-2xl font-bold">
                    ShopSphere
                </Link>

                <div className="flex gap-6">
                    <Link href="/">Home</Link>
                    <Link href="/items">Items</Link>

                    {isLoggedIn && (
                        <Link href="/add-item">Add Item</Link>
                    )}
                </div>

                <div>
                    {!isLoggedIn ? (
                        <Link
                            href="/login"
                            className="px-4 py-2 border rounded hover:bg-white hover:text-black transition"
                        >
                            Login
                        </Link>
                    ) : (
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 border rounded hover:bg-white hover:text-black transition"
                        >
                            Logout
                        </button>
                    )}
                </div>

            </div>
        </nav>
    );
}
