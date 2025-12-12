import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Upload() {
    const [title, setTitle] = useState("");
    const [artist, setArtist] = useState("");
    const [album, setAlbum] = useState("");
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return alert("Please select a file");

        const formData = new FormData();
        formData.append("audio", file);
        formData.append("title", title);
        formData.append("artist", artist);
        formData.append("album", album);

        setUploading(true);
        try {
            await api.post("/songs/upload", formData);
            alert("Upload successful!");
            navigate("/home");
        } catch (err) {
            console.error("Upload error details:", err);
            const msg = err.response?.data?.message || err.message || "Upload failed";
            alert(`Upload Failed: ${msg}`);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={{ padding: 20, color: "white", display: "flex", justifyContent: "center", minHeight: "80vh", alignItems: "center" }}>
            <form onSubmit={handleSubmit} style={{ background: "#222", padding: 30, borderRadius: 10, width: 400 }}>
                <h2 style={{ textAlign: "center", marginBottom: 20 }}>Upload Song</h2>
                <div style={{ marginBottom: 15 }}>
                    <label style={{ display: "block", marginBottom: 5 }}>Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 5, border: "none", boxSizing: "border-box" }} required />
                </div>
                <div style={{ marginBottom: 15 }}>
                    <label style={{ display: "block", marginBottom: 5 }}>Artist</label>
                    <input type="text" value={artist} onChange={(e) => setArtist(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 5, border: "none", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: 15 }}>
                    <label style={{ display: "block", marginBottom: 5 }}>Album</label>
                    <input type="text" value={album} onChange={(e) => setAlbum(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 5, border: "none", boxSizing: "border-box" }} />
                </div>
                <div style={{ marginBottom: 25 }}>
                    <label style={{ display: "block", marginBottom: 5 }}>Audio File (MP3)</label>
                    <input type="file" accept="audio/*" onChange={handleFileChange} style={{ width: "100%", color: "white" }} required />
                </div>
                <button type="submit" disabled={uploading} style={{ padding: 12, background: "#1db954", border: "none", color: "white", width: "100%", cursor: "pointer", borderRadius: 20, fontSize: 16, fontWeight: "bold" }}>
                    {uploading ? "Uploading..." : "Upload"}
                </button>
            </form>
        </div>
    );
}

export default Upload;
