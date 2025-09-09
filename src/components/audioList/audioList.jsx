// audioList.jsx (version adaptée pour YouTube)
import { useAudioContext } from "../../context/audioContext";
import style from "./audioList.module.css";
import { tracks } from "../data/tracksData.js";

export function AudioList() {
    const { play, pause, isPlaying, currentTrack, setCurrentTrack } = useAudioContext();

    return (
        <div className={style.container}>
            <div className={style.header}>
                <h2>Your Playlist</h2>
                <span>{tracks.length} médias</span>
            </div>
            
            {tracks.map((track) => (
                <div key={track.id} className={`${style.song} ${currentTrack === track.src ? style.songIsPlaying : ""}`}>
                    <img src={track.imgSrc} alt={track.title} className={style.trackImage} />
                    
                    <div className={style.trackInfo}>
                        <div
                            className={`${style.trackTitle} ${currentTrack === track.src ? style.titleIsPlaying : ""}`}
                            onClick={() => setCurrentTrack(track.src)}
                        >
                            {track.title}
                        </div>
                        <div className={style.trackArtist}>Artiste</div>
                        <div className={style.trackDetails}>
                            <span className={style.trackType}>{track.type === 'video' ? 'Vidéo' : 'Audio'}</span>
                            {track.duration && <span className={style.trackDuration}>{track.duration}</span>}
                        </div>
                    </div>
                    
                    <div className={style.trackActions}>
                        {currentTrack === track.src ? (
                            <button className={style.btnPrimary} onClick={isPlaying ? pause : play}>
                                {isPlaying ? 
                                    (<img src="/pause-fill.svg" alt="Pause" />) :
                                    (<img src="/play-fill.svg" alt="Play" />)
                                }
                            </button>
                        ) : (
                            <button className={style.btnPrimary} onClick={() => setCurrentTrack(track.src)}>
                                <img src="/play-fill.svg" alt="Play" />
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}