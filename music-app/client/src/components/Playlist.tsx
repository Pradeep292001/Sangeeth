import React, { useEffect, useState } from 'react';
import { useStore } from '../store';
import { createPlaylist, getPlaylists, addTrackToPlaylist, getPlaylistTracks } from '../api/client';

export const Playlist: React.FC = () => {
    const { playlists, setPlaylists, currentTrack } = useStore();
    const [newPlaylistName, setNewPlaylistName] = useState('');
    const [selectedPlaylist, setSelectedPlaylist] = useState<number | null>(null);
    const [tracks, setTracks] = useState<any[]>([]);

    useEffect(() => {
        loadPlaylists();
    }, []);

    useEffect(() => {
        if (selectedPlaylist) {
            loadTracks(selectedPlaylist);
        }
    }, [selectedPlaylist]);

    const loadPlaylists = async () => {
        try {
            const data = await getPlaylists();
            setPlaylists(data);
        } catch (err) {
            console.log('Could not load playlists:', err);
        }
    };

    const loadTracks = async (id: number) => {
        try {
            const data = await getPlaylistTracks(id);
            setTracks(data);
        } catch (err) {
            console.log('Could not load tracks:', err);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPlaylistName) return;

        await createPlaylist(newPlaylistName);
        setNewPlaylistName('');
        loadPlaylists();
    };

    const addToPlaylist = async (playlistId: number) => {
        if (!currentTrack) return;
        await addTrackToPlaylist(playlistId, currentTrack);
        if (selectedPlaylist === playlistId) {
            loadTracks(playlistId);
        }
        alert('Added to playlist!');
    };

    return (
        <div className="playlist-panel">
            <h2 className="playlist-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.93" x2="9.17" y1="4.93" y2="9.17"></line><line x1="14.83" x2="19.07" y1="14.83" y2="19.07"></line><line x1="14.83" x2="19.07" y1="9.17" y2="4.93"></line><line x1="4.93" x2="9.17" y1="19.07" y2="14.83"></line></svg>
                Your Library
            </h2>

            <form onSubmit={handleCreate} className="playlist-form">
                <input
                    type="text"
                    value={newPlaylistName}
                    onChange={(e) => setNewPlaylistName(e.target.value)}
                    placeholder="New Playlist"
                    className="playlist-input"
                />
                <button type="submit" className="add-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                </button>
            </form>

            <div className="playlist-list">
                {playlists.map((pl) => (
                    <div key={pl.id} className="playlist-item">
                        <div
                            className="playlist-header"
                            onClick={() => setSelectedPlaylist(pl.id === selectedPlaylist ? null : pl.id)}
                        >
                            <span className="playlist-name">{pl.name}</span>
                            <span className="playlist-date">{new Date(pl.created_at).toLocaleDateString()}</span>
                        </div>

                        {currentTrack && (
                            <button onClick={() => addToPlaylist(pl.id)} className="add-track-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                                Add current track
                            </button>
                        )}

                        {selectedPlaylist === pl.id && (
                            <div className="playlist-tracks">
                                {tracks.map((t) => (
                                    <div key={t.id} className="playlist-track">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
                                        <span>{t.title}</span>
                                    </div>
                                ))}
                                {tracks.length === 0 && <span className="empty-text">No tracks yet</span>}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
