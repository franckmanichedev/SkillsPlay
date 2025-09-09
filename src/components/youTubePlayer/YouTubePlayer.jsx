// components/YouTubePlayer/YouTubePlayer.jsx
import { useState, useRef, useEffect } from 'react';
import { useAudioContext } from '../../context/audioContext';
import { tracks } from '../data/tracksData';
import style from './YouTubePlayer.module.css';

export function YouTubePlayer() {
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    play,
    pause,
    seek,
    setVolume,
    toggleMute,
    currentTrack,
    currentTrackData,
    setCurrentTrack,
    isVideo,
    videoRef
  } = useAudioContext();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const progressRef = useRef(null);
  const controlsTimeout = useRef(null);
  const containerRef = useRef(null);
  const localVideoRef = useRef(null);

  // Synchroniser les refs vidéo
  useEffect(() => {
    if (videoRef && localVideoRef.current) {
      videoRef.current = localVideoRef.current;
    }
  }, [videoRef]);

  // Trouver l'index de la piste actuelle
  const currentIndex = tracks.findIndex(t => t.src === currentTrack);

  // Navigation entre les pistes
  const playNext = () => {
    if (currentIndex < tracks.length - 1) {
      setCurrentTrack(tracks[currentIndex + 1].src);
    }
  };

  const playPrevious = () => {
    if (currentIndex > 0) {
      setCurrentTrack(tracks[currentIndex - 1].src);
    }
  };

  // Gestion du volume
  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  // Gestion de la progression
  const handleProgressClick = (e) => {
    if (!progressRef.current) return;
    
    const rect = progressRef.current.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    const newTime = clickPosition * duration;
    
    seek(newTime);
  };

  // Gestion du plein écran
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error('Error attempting to enable fullscreen:', err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Écouter les changements de mode plein écran
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Contrôles automatiques qui disparaissent
  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      
      if (controlsTimeout.current) {
        clearTimeout(controlsTimeout.current);
      }
      
      controlsTimeout.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    };

    const handleMouseLeave = () => {
      setShowControls(false);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }
    
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (controlsTimeout.current) {
        clearTimeout(controlsTimeout.current);
      }
    };
  }, []);

  if (!currentTrack) {
    return (
      <div className={style.videoContainer} ref={containerRef}>
        <div className={style.placeholder}>
          <p>Sélectionnez une piste pour commencer</p>
        </div>
      </div>
    );
  }

  return (
    <div className={style.videoContainer} ref={containerRef}>
      <div className={style.videoPlayer}>
        {isVideo ? (
          <video
            ref={localVideoRef}
            className={style.videoElement}
            poster={currentTrackData?.imgSrc}
            onClick={isPlaying ? pause : play}
          >
            <source src={currentTrack} type="video/mp4" />
            Votre navigateur ne supporte pas la lecture de vidéos.
          </video>
        ) : (
          <img 
            src={currentTrackData?.imgSrc || "/default-cover.jpg"} 
            alt={currentTrackData?.title} 
            className={style.videoThumbnail}
            onClick={isPlaying ? pause : play}
          />
        )}
        
        <div className={`${style.controls} ${showControls ? style.visible : ''}`}>
          {/* Contrôles centraux */}
          <div className={style.centerControls}>
            <button className={style.controlButton} onClick={playPrevious}>
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>
            
            <button 
              className={style.playPauseButton} 
              onClick={isPlaying ? pause : play}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" fill="white">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            
            <button className={style.controlButton} onClick={playNext}>
              <svg viewBox="0 0 24 24" fill="white">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
              </svg>
            </button>
          </div>
          
          {/* Barre de progression */}
          <div className={style.progressContainer}>
            <div 
              ref={progressRef}
              className={style.progressBar}
              onClick={handleProgressClick}
            >
              <div 
                className={style.progressFill} 
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className={style.progressHandle} />
              </div>
            </div>
          </div>
          
          {/* Contrôles inférieurs */}
          <div className={style.bottomControls}>
            <div className={style.timeInfo}>
              <span>{formatTime(currentTime)}</span> / 
              <span>{formatTime(duration)}</span>
            </div>
            
            <div className={style.rightControls}>
              <button 
                className={style.controlButton} 
                onClick={toggleMute}
              >
                {isMuted || volume === 0 ? (
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M3.63 3.63a.996.996 0 000 1.41L7.29 8.7 7 9H4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71v-4.17l4.18 4.18c-.49.37-1.02.68-1.6.91-.36.15-.58.53-.58.92 0 .72.73 1.18 1.39.91.8-.33 1.55-.77 2.22-1.31l1.34 1.34a.996.996 0 101.41-1.41L5.05 3.63c-.39-.39-1.02-.39-1.41 0zM19 12c0 .82-.15 1.61-.41 2.34l1.53 1.53c.56-1.17.88-2.48.88-3.87 0-3.83-2.4-7.11-5.78-8.4-.59-.23-1.22.23-1.22.86v.19c0 .38.25.71.61.85C17.18 6.54 19 9.06 19 12zm-8.71-6.29l-.17.17L12 7.76V6.41c0-.89-1.08-1.33-1.71-.7zM16.5 12A4.5 4.5 0 0014 7.97v1.79l2.48 2.48c.01-.08.02-.16.02-.24z"/>
                  </svg>
                ) : volume < 0.5 ? (
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                  </svg>
                )}
              </button>
              
              <div className={style.volumeSlider}>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className={style.volumeRange}
                />
              </div>
              
              <button 
                className={style.controlButton}
                onClick={toggleFullscreen}
              >
                {isFullscreen ? (
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="white">
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Info de la vidéo */}
      <div className={style.videoInfo}>
        <h2 className={style.videoTitle}>{currentTrackData?.title}</h2>
        <div className={style.videoStats}>
          <span>124K vues</span> • <span>il y a 2 jours</span>
          {currentTrackData?.type === 'video' && <span> • Vidéo</span>}
        </div>
      </div>
    </div>
  );

  // Fonction helper pour formater le temps
  function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
}