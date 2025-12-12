import React from "react";
import "./SongCard.css";

function SongCard({ song, setCurrentSong, onSave }) {
    const handleSave = async (e) => {
        e.stopPropagation();
        if (onSave) {
            onSave(song);
            return;
        }
        try {
            const { default: api } = await import("../api");
            await api.put(`/users/save/${song.id || song._id}`);
            alert("Added to Library!");
        } catch (err) {
            console.error(err);
            alert("Please login to save songs");
        }
    };

    return (
        <div className="songcard-container" onClick={() => setCurrentSong(song)}>
            <img src={song.cover || song.coverUrl || "https://via.placeholder.com/150"} alt="cover" className="songcard-cover" />
            <div className="songcard-info">
                <strong className="songcard-title">{song.title}</strong>
                <p className="songcard-artist">{song.artist}</p>
            </div>
            <button className="save-btn" onClick={handleSave}>❤️</button>
        </div>
    );
}

export default SongCard;
