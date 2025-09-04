"use client";

import { useState, useEffect, useRef } from "react";

export default function MusicPlayer() {
  const musicPlaylist = [
    "/music/1.mp3",
    "/music/2.mp3",
    "/music/3.mp3",
    "/music/4.mp3",
  ];

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setCurrentSongIndex(Math.floor(Math.random() * musicPlaylist.length));
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;

    const playNextSong = () => {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * musicPlaylist.length);
      } while (musicPlaylist.length > 1 && nextIndex === currentSongIndex);
      setCurrentSongIndex(nextIndex);
    };

    audio.addEventListener("ended", playNextSong);

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }

    return () => {
      audio.removeEventListener("ended", playNextSong);
    };
  }, [currentSongIndex, isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex items-center">
      <audio
        ref={audioRef}
        src={musicPlaylist[currentSongIndex]}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button
        onClick={togglePlayPause}
        className="bg-grey-500 hover:bg-yellow-600 text-white font-bold p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
        aria-label={isPlaying ? "Pause Music" : "Play Music"}
      >
        {isPlaying ? (
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 9v6m4-6v6"
            />
          </svg>
        ) : (
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}