import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={{ background: "#111", color: "white", padding: "12px 20px", display: "flex", justifyContent: "space-between" }}>
            <div>
                <Link to="/home" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Sangeet 🎵</Link>
            </div>

            <div>
                <Link to="/search" style={{ color: "white", marginRight: 12 }}>Search</Link>
                <Link to="/library" style={{ color: "white", marginRight: 12 }}>Library</Link>
                <Link to="/upload" style={{ color: "white", marginRight: 12 }}>Upload</Link>

                {user ? (
                    <>
                        <span style={{ marginRight: 10 }}>{user.email}</span>
                        <button onClick={handleLogout} style={{ background: "#1db954", border: "none", padding: "6px 10px", borderRadius: 6, cursor: "pointer" }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" style={{ color: "white" }}>Login</Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
