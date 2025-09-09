import { useEffect, useRef, useState } from "react";

export function useAudioPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTrack, setCurrentTrack] = useState(null);



    const audioRef =useRef(new Audio());

    useEffect(() => {
        const audio = audioRef.current;
        console.log(audioRef);

        const updateCurrentTime = () => setCurrentTime(audio.currentTime);
        const updateDuration = () => setDuration(audio.duration);

        audio.addEventListener("timeupdate", updateCurrentTime);
        audio.addEventListener("loadedmetadata", updateDuration);

        return () => {
            audio.removeEventListener("timeupdate", updateCurrentTime);
            audio.removeEventListener("loadedmetadata", updateDuration);
        }
    }, [])

    useEffect(() => {
        if(currentTrack){
            audioRef.current.src = currentTrack;
            play();
        }
    }, [currentTrack]);

    const play = () => {
        audioRef.current.play();
        setIsPlaying(true);
    }

    const pause = () => {
        audioRef.current.pause();
        setIsPlaying(false);
    }

    const formatTime = (second) => {
        const minutes = Math.floor(second / 60);
        const secondes = Math.floor(second % 60);
        return(`${minutes}:${secondes < 10 ? "0" : ""}${secondes}`);
    }

    return{
        // Des informations sur le lecteur audio et des outils pour le piloter 
        isPlaying,
        currentTime,
        currentFormatedTime: formatTime(currentTime),
        duration,
        durationFormatedTime: formatTime(duration),
        play,
        pause,
        currentTrack,
        setCurrentTrack,
    };
}