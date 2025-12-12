import { create } from 'zustand';
import { Track, Playlist } from './types';

interface AppState {
    currentTrack: Track | null;
    isPlaying: boolean;
    setCurrentTrack: (track: Track) => void;
    setIsPlaying: (isPlaying: boolean) => void;
    playlists: Playlist[];
    setPlaylists: (playlists: Playlist[]) => void;
}

export const useStore = create<AppState>((set) => ({
    currentTrack: null,
    isPlaying: false,
    setCurrentTrack: (track) => set({ currentTrack: track, isPlaying: true }),
    setIsPlaying: (isPlaying) => set({ isPlaying }),
    playlists: [],
    setPlaylists: (playlists) => set({ playlists }),
}));
