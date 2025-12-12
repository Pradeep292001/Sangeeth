import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result.success) {
            navigate("/home");
        } else {
            alert(result.message);
        }
    };

    return (
        <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <form onSubmit={handleSubmit} style={{ background: "#222", padding: 24, borderRadius: 8, width: 320 }}>
                <h2 style={{ color: "white", textAlign: "center" }}>Login to Sangeet</h2>
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ width: "100%", padding: 8, marginTop: 12, boxSizing: "border-box" }} />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ width: "100%", padding: 8, marginTop: 12, boxSizing: "border-box" }} />
                <button type="submit" style={{ width: "100%", padding: 10, marginTop: 14, background: "#1db954", color: "white", border: "none", cursor: "pointer", fontWeight: "bold", borderRadius: 20 }}>
                    Login
                </button>
                <div style={{ textAlign: "center", margin: "16px 0", color: "#b3b3b3", fontSize: 12 }}>OR</div>
                <button type="button" onClick={() => alert("Google Sign-In logic would go here (requires valid Client ID)")} style={{ width: "100%", padding: 10, background: "white", color: "#181818", border: "1px solid #b3b3b3", cursor: "pointer", fontWeight: "bold", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>G</span> Continue with Google
                </button>
            </form>
        </div>
    );
}

export default Login;
