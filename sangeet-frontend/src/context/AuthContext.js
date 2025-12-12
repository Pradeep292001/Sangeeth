import React, { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);

    const login = async (email, password) => {
        try {
            const { data } = await api.post("/auth/login", { email, password });
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            setUser(data.user);
            return { success: true };
        } catch (err) {
            console.error("API Login failed, falling back to demo mode", err);
            // FALLBACK TO DEMO MODE
            if (email === "test@test.com" && password === "password") {
                const demoUser = { _id: "dummy123", name: "Test User", email: "test@test.com" };
                localStorage.setItem("token", "dummy-token");
                localStorage.setItem("user", JSON.stringify(demoUser));
                setUser(demoUser);
                return { success: true };
            }
            const msg = err.response?.data?.message || err.message || "Login failed. Ensure Backend/MongoDB is running.";
            return { success: false, message: msg };
        }
    };

    const register = async (name, email, password) => {
        try {
            const { data } = await api.post("/auth/register", { name, email, password });
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            setUser(data.user);
            return { success: true };
        } catch (err) {
            console.error(err);
            return { success: false, message: err.response?.data?.message || "Registration failed" };
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
