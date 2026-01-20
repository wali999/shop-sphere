'use client';

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
// import { useAuth } from "../context/AuthContext"; // make sure path is correct

export default function Login() {
    const router = useRouter();
    const { login } = useAuth(); // get login function from context

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        // Hardcoded credentials
        const validEmail = "admin@shopsphere.com";
        const validPassword = "123456";

        if (email === validEmail && password === validPassword) {
            // Use login() from context
            login();

            toast.success("Login successful!");
            router.push("/items");
        } else {
            setError("Invalid email or password");
        }
    };

    return (
        <section className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="w-full max-w-md border rounded-lg p-8 shadow-md">

                <h1 className="text-2xl font-bold text-center mb-6">
                    Login to ShopSphere
                </h1>

                <form onSubmit={handleLogin} className="space-y-4">

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 border rounded-lg"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-4 py-3 border rounded-lg"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="text-red-600 text-sm">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
                    >
                        Login
                    </button>

                </form>

                <p className="text-sm text-gray-500 mt-4 text-center">
                    Use: admin@shopsphere.com / 123456
                </p>

            </div>
        </section>
    );
}
