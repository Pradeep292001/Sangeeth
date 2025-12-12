export interface Song {
    id: number;
    title: string;
    artist: string;
    album: string;
    duration: number;
    file_path: string;
    cover_url: string | null;
    created_at: string;
}

export interface Playlist {
    id: number;
    name: string;
    description: string | null;
    cover_url: string | null;
    created_at: string;
    song_count?: number;
}

export interface PlaylistSong {
    id: number;
    playlist_id: number;
    song_id: number;
    position: number;
    added_at: string;
    song?: Song;
}
