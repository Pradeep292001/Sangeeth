import React, { useRef, useEffect } from 'react';
import { useStore } from '../store';

export const Player: React.FC = () => {
    const { currentTrack, isPlaying, setIsPlaying } = useStore();
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(() => setIsPlaying(false));
            } else {
                audioRef.current.pause();
            }
        }
    }, [currentTrack, isPlaying, setIsPlaying]);

    if (!currentTrack) return null;

    return (
        <div className="player">
            <div className="player-inner">
                <div className="player-track">
                    <img src={currentTrack.album.cover_medium} alt={currentTrack.title} className="player-cover" />
                    <div className="player-info">
                        <h4>{currentTrack.title}</h4>
                        <p>{currentTrack.artist.name}</p>
                    </div>
                </div>

                <div className="player-controls">
                    <button className="control-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" x2="5" y1="19" y2="5"></line></svg>
                    </button>
                    <button className="play-btn" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                        )}
                    </button>
                    <button className="control-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" x2="19" y1="5" y2="19"></line></svg>
                    </button>
                </div>

                <div className="player-volume">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                    <div className="volume-bar">
                        <div className="volume-fill"></div>
                    </div>
                </div>
            </div>
            <audio ref={audioRef} src={currentTrack.preview} onEnded={() => setIsPlaying(false)} />
        </div>
    );
};
