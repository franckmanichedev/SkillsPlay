import { useAudioContext } from "../../context/audioContext";
import { tracks } from "../data/tracksData";
import style from "./mobileAudioList.module.css";

export function MobileAudioList() {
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
    setCurrentTrack, 
  } = useAudioContext();

  return (
    <div className={style.mobileContainer}>
      <div className={style.header}>
        <h1>Music Player</h1>
        <div className={style.menuIcon}>≡</div>
      </div>
      
      <div className={style.nowPlayingCard}>
        <img 
          src={tracks.find(t => t.src === currentTrack)?.imgSrc || "/default-cover.jpg"} 
          alt="Now Playing" 
          className={style.coverArt}
        />
        <div className={style.trackInfo}>
          <h2>{tracks.find(t => t.src === currentTrack)?.title || "Select a track"}</h2>
          <p>Artist Name</p>
        </div>
        <button 
          className={style.playButton} 
          onClick={currentTrack ? (isPlaying ? pause : play) : () => setCurrentTrack(tracks[0].src)}
        >
          {currentTrack && isPlaying ? "❚❚" : "▶"}
        </button>
      </div>
      
      <div className={style.playlist}>
        <h3>Your Playlist</h3>
        <div className={style.trackList}>
          {tracks.map(track => (
            <div 
              key={track.id} 
              className={`${style.trackItem} ${currentTrack === track.src ? style.active : ""}`}
              onClick={() => setCurrentTrack(track.src)}
            >
              <img src={track.imgSrc} alt={track.title} className={style.trackThumb} />
              <div className={style.trackDetails}>
                <div className={style.trackTitle}>{track.title}</div>
                <div className={style.trackArtist}>Artist</div>
              </div>
              <div className={style.trackDuration}>3:45</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}