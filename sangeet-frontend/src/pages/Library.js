import React, { useState, useEffect } from "react";
import SongCard from "../components/SongCard";
import api from "../api";

function Library({ setCurrentSong }) {
    const [library, setLibrary] = useState([]);

    useEffect(() => {
        fetchLibrary();
    }, []);

    const fetchLibrary = async () => {
        try {
            const { data } = await api.get("/users/me");
            setLibrary(data.savedSongs || []);
        } catch (err) {
            console.error(err);
        }
    };

    const removeSong = async (songId) => {
        try {
            const { data } = await api.delete(`/users/save/${songId}`);
            setLibrary(data);
        } catch (err) {
            console.error(err);
            alert("Failed to remove song");
        }
    };

    return (
        <div style={{ padding: 20, paddingBottom: 100 }}>
            <h1>📚 Your Library</h1>

            {library.length === 0 ? (
                <p>No saved songs yet. Search and save some!</p>
            ) : (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
                    {library.map((song) => (
                        <div key={song._id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <SongCard
                                song={{ ...song, id: song._id }} // Normalize ID
                                setCurrentSong={setCurrentSong}
                            />
                            <button
                                onClick={() => removeSong(song._id)}
                                style={{
                                    marginTop: 10,
                                    background: "red",
                                    color: "white",
                                    border: "none",
                                    padding: "6px 10px",
                                    borderRadius: "5px",
                                    cursor: "pointer",
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Library;
