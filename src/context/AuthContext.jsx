'use client';

import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        if (typeof document === "undefined") return false;
        return document.cookie
            .split("; ")
            .some(row => row.startsWith("auth="));
    });

    const login = () => {
        document.cookie = "auth=true; path=/";
        setIsLoggedIn(true);
    };

    const logout = () => {
        document.cookie = "auth=; Max-Age=0; path=/";
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
