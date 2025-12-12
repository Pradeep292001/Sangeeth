import React from "react";
import { useAuth } from "../context/AuthContext";
import "./Profile.css";

function Profile() {
    const { user, logout } = useAuth();

    if (!user) return <div>Please login.</div>;

    return (
        <div className="profile-container">
            <button onClick={() => window.history.back()} style={{ background: "transparent", border: "none", color: "white", fontSize: "24px", cursor: "pointer", marginBottom: "20px" }}>
                ← Back
            </button>
            <div className="profile-header">
                <div className="profile-avatar">
                    {user.name ? user.name[0].toUpperCase() : "U"}
                </div>
                <div className="profile-info">
                    <p className="profile-label">Profile</p>
                    <h1 className="profile-name">{user.name || "User"}</h1>
                    <p className="profile-email">{user.email}</p>
                </div>
            </div>

            <div className="profile-actions">
                <button className="logout-btn" onClick={logout}>Logout</button>
            </div>
        </div>
    );
}

export default Profile;
