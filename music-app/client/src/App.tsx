import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import type { Song, Playlist } from './types';
import * as api from './api/client';

function App() {
  console.log("App component rendering...");
  // State
  const [songs, setSongs] = useState<Song[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [activeView, setActiveView] = useState<'home' | 'playlist'>('home');
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [playlistSongs, setPlaylistSongs] = useState<Song[]>([]);

  const audioRef = useRef<HTMLAudioElement>(null);

  // Load data
  useEffect(() => {
    loadSongs();
    loadPlaylists();
  }, []);

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setProgress(audio.currentTime);
    const handleDurationChange = () => setDuration(audio.duration || 0);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Play/pause when isPlaying changes
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  // Volume control
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const loadSongs = async () => {
    try {
      const data = await api.getSongs();
      setSongs(data);
    } catch (err) {
      console.error('Failed to load songs:', err);
    }
  };

  const loadPlaylists = async () => {
    try {
      const data = await api.getPlaylists();
      setPlaylists(data);
    } catch (err) {
      console.error('Failed to load playlists:', err);
    }
  };

  const playSong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (currentSong) {
      setIsPlaying(!isPlaying);
    }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = percent * duration;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const viewPlaylist = async (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    setActiveView('playlist');
    try {
      const songs = await api.getPlaylistSongs(playlist.id);
      setPlaylistSongs(songs);
    } catch (err) {
      console.error('Failed to load playlist songs:', err);
    }
  };

  return (
    <div className="app">
      <div className="main-container">
        {/* Sidebar */}
        <nav className="sidebar">
          <div className="sidebar-section">
            <div className="sidebar-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" />
              </svg>
              Spotify Clone
            </div>
            <button
              className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
              onClick={() => setActiveView('home')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z" />
              </svg>
              Home
            </button>
          </div>

          <div className="sidebar-section" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="library-header">
              <h3>Your Library</h3>
              <button onClick={() => setShowPlaylistModal(true)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
            <div className="playlist-list">
              {playlists.map(playlist => (
                <div
                  key={playlist.id}
                  className={`playlist-item ${selectedPlaylist?.id === playlist.id ? 'active' : ''}`}
                  onClick={() => viewPlaylist(playlist)}
                >
                  <div className="playlist-cover">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 18V5l12-2v13M6 15H2v-4h4M18 13c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3zM6 18c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3z" />
                    </svg>
                  </div>
                  <div className="playlist-info">
                    <h4>{playlist.name}</h4>
                    <p>Playlist • {playlist.song_count || 0} songs</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          {activeView === 'home' ? (
            <>
              <div className="main-header">
                <h1>Your Music</h1>
                <button className="upload-btn" onClick={() => setShowUploadModal(true)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 4v16m8-8H4" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  Upload Song
                </button>
              </div>

              {songs.length === 0 ? (
                <div className="empty-state">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 18V5l12-2v13" />
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="16" r="3" />
                  </svg>
                  <h3>No songs yet</h3>
                  <p>Upload your first song to get started!</p>
                </div>
              ) : (
                <div className="song-grid">
                  {songs.map(song => (
                    <div
                      key={song.id}
                      className="song-card"
                      onClick={() => playSong(song)}
                    >
                      <div className="song-card-cover">
                        {song.cover_url ? (
                          <img src={`http://localhost:3000${song.cover_url}`} alt={song.title} />
                        ) : (
                          <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 18V5l12-2v13" />
                            <circle cx="6" cy="18" r="3" />
                            <circle cx="18" cy="16" r="3" />
                          </svg>
                        )}
                        <div className="play-overlay">
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                      </div>
                      <h4>{song.title}</h4>
                      <p>{song.artist}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="main-header">
                <h1>{selectedPlaylist?.name}</h1>
              </div>
              {playlistSongs.length === 0 ? (
                <div className="empty-state">
                  <h3>This playlist is empty</h3>
                  <p>Add some songs from your library!</p>
                </div>
              ) : (
                <div className="song-grid">
                  {playlistSongs.map(song => (
                    <div
                      key={song.id}
                      className="song-card"
                      onClick={() => playSong(song)}
                    >
                      <div className="song-card-cover">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M9 18V5l12-2v13" />
                          <circle cx="6" cy="18" r="3" />
                          <circle cx="18" cy="16" r="3" />
                        </svg>
                        <div className="play-overlay">
                          <svg viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                      </div>
                      <h4>{song.title}</h4>
                      <p>{song.artist}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Player */}
      <div className="player">
        <div className="player-left">
          {currentSong && (
            <>
              <div className="player-cover">
                {currentSong.cover_url ? (
                  <img src={`http://localhost:3000${currentSong.cover_url}`} alt={currentSong.title} />
                ) : (
                  <div style={{ background: 'linear-gradient(135deg, #450af5, #c4efd9)', width: '100%', height: '100%' }} />
                )}
              </div>
              <div className="player-info">
                <h4>{currentSong.title}</h4>
                <p>{currentSong.artist}</p>
              </div>
            </>
          )}
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button className="control-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 20L9 12l10-8v16zM7 19V5H5v14h2z" />
              </svg>
            </button>
            <button className="control-btn primary" onClick={togglePlay}>
              {isPlaying ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              )}
            </button>
            <button className="control-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 4l10 8-10 8V4zm12 0h2v16h-2V4z" />
              </svg>
            </button>
          </div>
          <div className="progress-container">
            <span className="progress-time">{formatTime(progress)}</span>
            <div className="progress-bar" onClick={seek}>
              <div className="progress-fill" style={{ width: duration ? `${(progress / duration) * 100}%` : '0%' }} />
            </div>
            <span className="progress-time">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="player-right">
          <div className="volume-container">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
            <div className="volume-bar" onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setVolume((e.clientX - rect.left) / rect.width);
            }}>
              <div className="volume-fill" style={{ width: `${volume * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentSong ? `http://localhost:3000${currentSong.file_path}` : undefined}
      />

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onUpload={() => {
            loadSongs();
            setShowUploadModal(false);
          }}
        />
      )}

      {/* Create Playlist Modal */}
      {showPlaylistModal && (
        <PlaylistModal
          onClose={() => setShowPlaylistModal(false)}
          onCreate={() => {
            loadPlaylists();
            setShowPlaylistModal(false);
          }}
        />
      )}
    </div>
  );
}

// Upload Modal Component
function UploadModal({ onClose, onUpload }: { onClose: () => void; onUpload: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    try {
      await api.uploadSong(file, {
        title: title || file.name.replace(/\.[^/.]+$/, ""),
        artist: artist || 'Unknown Artist',
        album: album || 'Unknown Album'
      });
      onUpload();
    } catch (err) {
      console.error('Upload failed:', err);
    }
    setUploading(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Upload Song</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Audio File</label>
            <input
              type="file"
              id="audio-file"
              className="file-input"
              accept="audio/*"
              onChange={e => setFile(e.target.files?.[0] || null)}
            />
            <label htmlFor="audio-file" className={`file-label ${file ? 'has-file' : ''}`}>
              {file ? file.name : 'Click to select an audio file (MP3, WAV, etc.)'}
            </label>
          </div>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Song title"
            />
          </div>
          <div className="form-group">
            <label>Artist</label>
            <input
              type="text"
              value={artist}
              onChange={e => setArtist(e.target.value)}
              placeholder="Artist name"
            />
          </div>
          <div className="form-group">
            <label>Album</label>
            <input
              type="text"
              value={album}
              onChange={e => setAlbum(e.target.value)}
              placeholder="Album name"
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!file || uploading}>
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Playlist Modal Component
function PlaylistModal({ onClose, onCreate }: { onClose: () => void; onCreate: () => void }) {
  const [name, setName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setCreating(true);
    try {
      await api.createPlaylist(name);
      onCreate();
    } catch (err) {
      console.error('Create failed:', err);
    }
    setCreating(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Create Playlist</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Playlist Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="My Awesome Playlist"
              autoFocus
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!name.trim() || creating}>
              {creating ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
