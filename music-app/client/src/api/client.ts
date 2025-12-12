import { Song, Playlist } from '../types';

const API_BASE = 'http://localhost:3000/api';

// Songs API
export const getSongs = async (): Promise<Song[]> => {
    const res = await fetch(`${API_BASE}/songs`);
    return res.json();
};

export const uploadSong = async (file: File, metadata: { title: string; artist: string; album: string }): Promise<Song> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', metadata.title);
    formData.append('artist', metadata.artist);
    formData.append('album', metadata.album);

    const res = await fetch(`${API_BASE}/songs`, {
        method: 'POST',
        body: formData
    });
    return res.json();
};

export const deleteSong = async (id: number): Promise<void> => {
    await fetch(`${API_BASE}/songs/${id}`, { method: 'DELETE' });
};

// Playlists API
export const getPlaylists = async (): Promise<Playlist[]> => {
    const res = await fetch(`${API_BASE}/playlists`);
    return res.json();
};

export const createPlaylist = async (name: string, description?: string): Promise<Playlist> => {
    const res = await fetch(`${API_BASE}/playlists`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description })
    });
    return res.json();
};

export const deletePlaylist = async (id: number): Promise<void> => {
    await fetch(`${API_BASE}/playlists/${id}`, { method: 'DELETE' });
};

export const getPlaylistSongs = async (id: number): Promise<Song[]> => {
    const res = await fetch(`${API_BASE}/playlists/${id}/songs`);
    return res.json();
};

export const addSongToPlaylist = async (playlistId: number, songId: number): Promise<void> => {
    await fetch(`${API_BASE}/playlists/${playlistId}/songs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ song_id: songId })
    });
};

export const removeSongFromPlaylist = async (playlistId: number, songId: number): Promise<void> => {
    await fetch(`${API_BASE}/playlists/${playlistId}/songs/${songId}`, { method: 'DELETE' });
};
