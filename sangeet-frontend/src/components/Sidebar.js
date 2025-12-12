import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
    const { logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <span role="img" aria-label="logo">🎵</span> Sangeet
            </div>

            <div className="sidebar-menu">
                <Link to="/home" className={`sidebar-item ${isActive("/home") ? "active" : ""}`}>
                    <span className="icon">🏠</span> Home
                </Link>
                <Link to="/search" className={`sidebar-item ${isActive("/search") ? "active" : ""}`}>
                    <span className="icon">🔍</span> Search
                </Link>
                <Link to="/library" className={`sidebar-item ${isActive("/library") ? "active" : ""}`}>
                    <span className="icon">📚</span> Your Library
                </Link>
            </div>

            <div className="sidebar-divider"></div>

            <div className="sidebar-menu">
                <Link to="/upload" className={`sidebar-item ${isActive("/upload") ? "active" : ""}`}>
                    <span className="icon">➕</span> Upload Song
                </Link>
                <div className="sidebar-item">
                    <span className="icon" style={{ background: "linear-gradient(135deg, #450af5, #c4efd9)", padding: 4, borderRadius: 2 }}>❤️</span> Liked Songs
                </div>
            </div>

            <div style={{ marginTop: "auto" }}>
                <div className="sidebar-item" onClick={logout}>
                    <span className="icon">🚪</span> Logout
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
