import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await register("User", email, password);
        if (result.success) {
            navigate("/home");
        } else {
            alert(result.message);
        }
    };

    return (
        <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <form onSubmit={handleSubmit} style={{ background: "#222", padding: 24, borderRadius: 8, width: 320 }}>
                <h2 style={{ color: "white", textAlign: "center" }}>Register</h2>
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: 8, marginTop: 12, boxSizing: "border-box" }} />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: 8, marginTop: 12, boxSizing: "border-box" }} />
                <button type="submit" style={{ width: "100%", padding: 10, marginTop: 14, background: "#1db954", color: "white", border: "none", cursor: "pointer", fontWeight: "bold" }}>
                    Register
                </button>
            </form>
        </div>
    );
}

export default Register;
