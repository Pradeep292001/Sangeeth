import React, { useEffect, useState } from "react";
import SongCard from "../components/SongCard";
import api from "../api";
import "./Home.css";
import localSongs, { albums } from "../data/songs";

function Home({ setCurrentSong }) {
    const [songs, setSongs] = useState([]);
    const [greeting, setGreeting] = useState("Good Day");

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");

        const fetchSongs = async () => {
            try {
                const { data } = await api.get("/songs");
                // Merge uploaded songs (from API) with local demo songs
                // Use a Map or check id to avoid duplicates if DB is seeded
                const allSongs = [...data, ...localSongs];

                // Simple deduplication based on ID just in case
                const uniqueSongs = Array.from(new Map(allSongs.map(item => [item.id || item._id, item])).values());

                setSongs(uniqueSongs);
            } catch (err) {
                console.error("Failed to fetch songs", err);
                setSongs(localSongs);
            }
        };
        fetchSongs();
    }, []);

    // Helper for "Made for you" section
    const madeForYou = songs.slice(0, 4);
    const yourMixes = songs.slice(2, 6);

    return (
        <div className="home-container">
            <div className="home-content">
                <h1 className="greeting">{greeting}</h1>

                {/* Top Grid Section (Good Morning) */}
                <div className="top-grid">
                    {songs.slice(0, 6).map(song => (
                        <div key={song.id} className="top-card" onClick={() => setCurrentSong(song)}>
                            <img src={song.cover} alt="cover" />
                            <span>{song.title}</span>
                        </div>
                    ))}
                </div>

                {/* Section: Made For Pradeep */}
                <h2 className="section-title">Made For You</h2>
                <div className="shelf-grid">
                    {madeForYou.map(song => (
                        <SongCard key={song.id} song={song} setCurrentSong={setCurrentSong} />
                    ))}
                </div>

                {/* Section: Your Top Mixes */}
                <h2 className="section-title">Your Top Mixes</h2>
                <div className="shelf-grid">
                    {yourMixes.map(song => (
                        <SongCard key={song.id} song={song} setCurrentSong={setCurrentSong} />
                    ))}
                </div>

                {/* Section: Popular Albums */}
                <h2 className="section-title">Popular Albums</h2>
                <div className="shelf-grid">
                    {albums.map(album => (
                        <div key={album.id} className="album-card">
                            <img src={album.cover} alt="album" />
                            <strong>{album.title}</strong>
                            <p>{album.artist}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Home;
