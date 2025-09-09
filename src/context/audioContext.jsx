// context/audioContext.jsx
import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { tracks } from '../components/data/tracksData';

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [currentTrackData, setCurrentTrackData] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideo, setIsVideo] = useState(false);
  const audioRef = useRef(new Audio());
  const videoRef = useRef(null);

  useEffect(() => {
    const track = tracks.find(t => t.src === currentTrack);
    setCurrentTrackData(track);
    setIsVideo(track?.type === 'video');
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnd = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnd);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnd);
    };
  }, []);

  useEffect(() => {
    if (currentTrack) {
      if(isVideo && videoRef.current) {
        videoRef.current.src = currentTrack;
        videoRef.current.load();
      } else {
        audioRef.current.src = currentTrack;
        audioRef.current.load();
      }
    }
  }, [currentTrack, isVideo]);

  useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.volume = isMuted ? 0 : volume;
    } else {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, isVideo]);

  const play = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.play();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(true);
  };

  const pause = () => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause();
    } else {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const seek = (time) => {
    if (isVideo && videoRef.current) {
      videoRef.current.currentTime = time;
    } else if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
    setCurrentTime(time);
  };

  const setVolumeLevel = (level) => {
    setVolume(level);
    if (level > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const value = {
    currentTrack,
    currentTrackData,
    setCurrentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isVideo,
    currentFormatedTime: formatTime(currentTime),
    durationFormatedTime: formatTime(duration),
    play,
    pause,
    seek,
    setVolume: setVolumeLevel,
    toggleMute,
    videoRef
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioContext() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
}