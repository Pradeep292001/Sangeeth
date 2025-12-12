import React, { useState, useEffect } from "react";
import SongCard from "../components/SongCard";
import api from "../api";

function SearchPage({ setCurrentSong }) {
    const [query, setQuery] = useState("");
    const [allSongs, setAllSongs] = useState([]);
    const [library, setLibrary] = useState(JSON.parse(localStorage.getItem("library")) || []);

    useEffect(() => {
        api.get("/songs")
            .then(({ data }) => setAllSongs(data))
            .catch(err => console.error(err));
    }, []);

    const saveSong = (song) => {
        const updated = [...library, song];
        setLibrary(updated);
        localStorage.setItem("library", JSON.stringify(updated));
        alert("Saved to library!");
    };

    const filteredSongs = allSongs.filter((song) =>
        song.title.toLowerCase().includes(query.toLowerCase()) ||
        (song.artist && song.artist.toLowerCase().includes(query.toLowerCase()))
    );

    return (
        <div style={{ padding: 20, paddingBottom: 100 }}>
            <h1>Search</h1>
            <input
                type="text"
                placeholder="Search songs, artists..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ width: "100%", padding: 12, borderRadius: 6, border: "none", fontSize: 16, background: "#333", color: "white", marginBottom: 20 }}
            />

            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                {filteredSongs.length === 0 ? (
                    <p style={{ color: "#aaa" }}>No songs found</p>
                ) : (
                    filteredSongs.map((song) => (
                        <SongCard
                            key={song.id}
                            song={song}
                            setCurrentSong={setCurrentSong}
                            onSave={saveSong}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default SearchPage;
