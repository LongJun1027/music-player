"use client";
import { Song } from "@/types/song";

import { useEffect, useRef, useState } from "react";

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  // 🎵 播放歌曲
  const playSong = (song: Song, index: number) => {
    setCurrentSong(song);

    setCurrentIndex(index);

    setIsPlaying(true);

    setTimeout(() => {
      audioRef.current?.play();
    }, 0);
  };

  // ▶️ 播放/暂停
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // 🎧 自动播放（核心）
  useEffect(() => {
    if (!currentSong || !audioRef.current) return;

    audioRef.current.load();

    audioRef.current.play();

    setIsPlaying(true);
  }, [currentSong]);
  // ⏱ 时间更新
  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  // 📦 音频加载
  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration);
  };
  const [songs, setSongs] = useState<Song[]>([]);

  useEffect(() => {
    const fetchSongs = async () => {
      const res = await fetch("/api/songs");
      const data = await res.json();
      setSongs(data);
    };
    fetchSongs();
  }, []);
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const savedFavorites = localStorage.getItem("favorites");
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    }
    return [];
  });

  const toggleFavorite = (title: string) => {
    if (favorites.includes(title)) {
      setFavorites(favorites.filter((item) => item !== title));
    } else {
      setFavorites([...favorites, title]);
    }
  };

  return {
    audioRef,

    currentSong,
    currentIndex,

    isPlaying,
    currentTime,
    setCurrentTime,
    duration,
    volume,

    setVolume,

    playSong,
    togglePlay,

    handleTimeUpdate,
    handleLoadedMetadata,
    songs,
    formatTime,
    favorites,
    toggleFavorite,
  };
}
