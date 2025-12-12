import React, { useEffect, useRef, useState } from "react";
import "./Player.css";

function Player({ currentSong }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progressPct, setProgressPct] = useState(0);
    const [duration, setDuration] = useState(0);

    // play when currentSong changes
    useEffect(() => {
        if (currentSong && audioRef.current) {
            audioRef.current.src = currentSong.url;

            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        setIsPlaying(true);
                    })
                    .catch((error) => {
                        console.error("Playback failed/interrupted:", error);
                        setIsPlaying(false);
                    });
            }
        } else {
            setIsPlaying(false);
        }
    }, [currentSong]);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    const onTimeUpdate = () => {
        const curr = audioRef.current.currentTime || 0;
        const dur = audioRef.current.duration || 0;
        setDuration(dur);
        setProgressPct(dur ? (curr / dur) * 100 : 0);
    };

    const onSeek = (e) => {
        const newPct = e.target.value;
        const newTime = (newPct / 100) * duration;
        audioRef.current.currentTime = newTime;
        setProgressPct(newPct);
    };

    const format = (sec) => {
        if (!sec || isNaN(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    return (
        <div className="player-fixed">
            <audio ref={audioRef} onTimeUpdate={onTimeUpdate} onEnded={() => setIsPlaying(false)} />
            <div className="player-left">
                {currentSong ? (
                    <>
                        <img src={currentSong.cover} alt="cover" className="player-cover" />
                        <div>
                            <div style={{ fontWeight: 700 }}>{currentSong.title}</div>
                            <div style={{ color: "#b3b3b3" }}>{currentSong.artist}</div>
                        </div>
                    </>
                ) : (
                    <div style={{ color: "#b3b3b3" }}>No song selected</div>
                )}
            </div>

            <div className="player-center">
                <div>
                    <button onClick={togglePlay} className="play-btn">{isPlaying ? "⏸" : "▶"}</button>
                </div>

                <div className="seek-row">
                    <span>{format((progressPct / 100) * duration)}</span>
                    <input type="range" min="0" max="100" value={progressPct} onChange={onSeek} />
                    <span>{format(duration)}</span>
                </div>
            </div>

            <div style={{ width: 120 }} />
        </div>
    );
}

export default Player;
