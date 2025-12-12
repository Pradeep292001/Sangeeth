import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchPage from "./pages/SearchPage";
import Library from "./pages/Library";
import Upload from "./pages/Upload";
import Profile from "./pages/Profile";
import Player from "./components/Player";

function Layout({ children, currentSong, isSidebarOpen, toggleSidebar }) {
    return (
        <div style={{ display: "flex" }}>
            {isSidebarOpen && <Sidebar />}
            <div style={{
                flex: 1,
                marginLeft: isSidebarOpen ? 240 : 0,
                paddingBottom: 90,
                background: "linear-gradient(to bottom, #202020, #000000)",
                minHeight: "100vh",
                transition: "margin-left 0.3s ease"
            }}>
                <Header toggleSidebar={toggleSidebar} />
                {children}
            </div>
            <Player currentSong={currentSong} />
        </div>
    );
}

function App() {
    const [currentSong, setCurrentSong] = useState(null);

    return (
        <AuthProvider>
            <Router>
                <AppRoutes currentSong={currentSong} setCurrentSong={setCurrentSong} />
            </Router>
        </AuthProvider>
    );
}

function AppRoutes({ currentSong, setCurrentSong }) {
    const { user } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    // Protected Layout Wrapper
    const ProtectedRoute = ({ children }) => {
        return user ? (
            <Layout currentSong={currentSong} isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar}>
                {children}
            </Layout>
        ) : (
            <Navigate to="/login" />
        );
    };

    return (
        <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/home" />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to="/home" />} />

            <Route path="/" element={<Navigate to={user ? "/home" : "/login"} />} />

            <Route path="/home" element={<ProtectedRoute><Home setCurrentSong={setCurrentSong} /></ProtectedRoute>} />
            <Route path="/search" element={<ProtectedRoute><SearchPage setCurrentSong={setCurrentSong} /></ProtectedRoute>} />
            <Route path="/library" element={<ProtectedRoute><Library setCurrentSong={setCurrentSong} /></ProtectedRoute>} />
            <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
    );
}

export default App;
