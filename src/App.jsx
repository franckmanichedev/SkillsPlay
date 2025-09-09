// App.jsx
import { useState, useEffect } from 'react';
import { AudioList } from './components/audioList/audioList';
import { YouTubePlayer } from './components/youTubePlayer/YouTubePlayer';
import { useAudioContext } from './context/audioContext';
import { tracks } from './components/data/tracksData';
import './App.css';

function App() {
  const [isMobileView, setIsMobileView] = useState(false);
  const { isPlaying, currentTrack } = useAudioContext();

  // Détection responsive
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobileView(window.innerWidth <= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Pour la version mobile
  if (isMobileView) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Music Player</h1>
        </header>
        
        <main className="app-main-mobile">
          <YouTubePlayer />
          <div className="playlist-container">
            <h3>Suggestions</h3>
            <AudioList />
          </div>
        </main>
      </div>
    );
  }

  // Version desktop (YouTube-like)
  return (
    <div className="app">
      <header className="app-header">
        <h1>YouTube-like Music Player</h1>
      </header>
      
      <main className="app-main-desktop">
        <div className="desktop-layout">
          <div className="video-column">
            <YouTubePlayer />
          </div>
          
          <div className="playlist-container">
            <h3>Suggestions</h3>
            <AudioList />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;