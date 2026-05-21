"use client";

import Image from "next/image";
import SongList from "@/components/SongList";
import ProgressBar from "@/components/ProgressBar";
import VolumeControl from "@/components/VolumeControl";
import { useEffect, useState } from "react";
import { Song } from "@/types/song";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import CurrentSongCard from "@/components/CurrentSongCard";
import Controls from "@/components/Controls";
import SearchBar from "@/components/SearchBar";
import EditModal from "@/components/EditModal";

export default function Player() {
  const {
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
    formatTime,
    favorites,
    toggleFavorite,
  } = useAudioPlayer();

  // =========================
  // 🎵 state
  // =========================
  const [songs, setSongs] = useState<Song[]>([]);
  const [search, setSearch] = useState("");
  const [editingSong, setEditingSong] = useState<Song | null>(null);

  // =========================
  // 📥 唯一数据源
  // =========================
  const fetchSongs = async () => {
    const res = await fetch("/api/songs");
    const data = await res.json();
    setSongs(data);
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  // =========================
  // 🗑 DELETE（稳定版）
  // =========================
  const deleteSong = async (id: number) => {
    await fetch("/api/songs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    await fetchSongs(); // ⭐关键
  };

  // =========================
  // ✏️ UPDATE（稳定版）
  // =========================
  const updateSong = async (song: Song) => {
    await fetch("/api/songs", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(song),
    });

    await fetchSongs(); // ⭐关键
    setEditingSong(null);
  };

  // =========================
  // 🔍 filter
  // =========================
  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      className={`bg-gradient-to-b ${
        currentSong?.theme || "from-gray-900 to-black"
      } p-10 rounded-2xl`}
    >
      {/* 🎧 audio */}
      <audio
        ref={audioRef}
        src={currentSong?.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => {
          if (songs.length === 0) return;
          const next = (currentIndex + 1) % songs.length;
          playSong(songs[next], next);
        }}
      />

      {/* 🎨 current song */}
      <CurrentSongCard currentSong={currentSong} />

      {/* ▶️ controls */}
      <Controls
        songs={songs}
        currentIndex={currentIndex}
        isPlaying={isPlaying}
        playSong={playSong}
        togglePlay={togglePlay}
      />

      {/* ⏱ progress */}
      <ProgressBar
        currentTime={currentTime}
        duration={duration}
        setCurrentTime={setCurrentTime}
        audioRef={audioRef}
        formatTime={formatTime}
      />

      <div className="flex justify-between text-sm text-gray-300 mb-4">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* 🔊 volume */}
      <VolumeControl volume={volume} setVolume={setVolume} audioRef={audioRef} />

      {/* 🔍 search */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* 🎵 list */}
      <SongList
        songs={filteredSongs}
        currentSong={currentSong}
        playSong={playSong}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        onDelete={deleteSong}
        onEdit={setEditingSong}
      />

      {/* ✏️ edit modal */}
      {editingSong && (
        <EditModal
          editingSong={editingSong}
          setEditingSong={setEditingSong}
          updateSong={updateSong}
        />
      )}
    </div>
  );
}
