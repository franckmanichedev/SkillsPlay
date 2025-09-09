// musicPlayer.jsx (version améliorée)
import { useAudioContext } from "../../context/audioContext";
import style from "./musicPlayer.module.css";
import { tracks } from "../data/tracksData";

export function MusicPlayer() {
    const {
        isPlaying,
        currentTime,
        currentFormatedTime,
        duration,
        durationFormatedTime,
        play,
        pause,
        currentTrack,
    } = useAudioContext();

    if(!currentTrack) return null;

    return (
        <div className={style.container}>
            <div className={style.playerInfo}>
                <span className={style.nowPlaying}>Now Playing</span>
                <span className={style.trackName}>{
                    tracks.find(track => track.src === currentTrack)?.title || "Unknown Track"
                }</span>
            </div>
            
            <div className={style.controls}>
                <button className={style.btnPrimary} onClick={isPlaying ? pause : play}>
                    {isPlaying ? 
                        (<img src="/pause-fill.svg" alt="Pause" />) :
                        (<img src="/play-fill.svg" alt="Play" />)
                    }
                </button>
            </div>
            
            <div className={style.progressContainer}>
                <span className={style.time}>{currentFormatedTime}</span>
                <progress 
                    className={style.progressBar} 
                    value={currentTime} 
                    max={duration} 
                />
                <span className={style.time}>{durationFormatedTime}</span>
            </div>
        </div>
    )
}