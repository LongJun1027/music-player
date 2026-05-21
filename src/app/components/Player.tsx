"use client";

import { useRef, useState } from "react";

// 🎵 数据（音乐列表）
const songs = [
  {
    title: "Jazz Vibes 🎷",
    url: "/audio/misty.mp3",
  },

  {
    title: "LoFi Chill 🌙",
    url: "/audio/demo1.wav",
  },
  {
    title: "Alternative 🔥",
    url: "/audio/88.wav",
  },
  { title: "jazz hippop", url: "/audio/Ebb Tide.mp3" },
];

export default function Player() {
  // 🎯 当前播放的音乐
  const [currentSong, setCurrentSong] = useState(songs[0]);

  // 🎯 播放状态
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // 🎯 直接控制 audio 标签
  const audioRef = useRef<HTMLAudioElement>(null);

  // ▶️ 播放函数
  const playSong = (song: (typeof songs)[0]) => {
    setCurrentSong(song);

    if (audioRef.current) {
      audioRef.current.src = song.url;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // ⏯ 播放 / 暂停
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

  return (
    <div className="bg-blue-900 p-6 rounded-2xl w-380px">
      {/* hidden audio */}
      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
          }
        }}
      />

      {/* 当前播放 */}
      <div className="mb-4">
        <p className="text-sm text-gray-400">Currently Vibing 🎵</p>
        <p className="text-green-400 font-bold">{currentSong.title}</p>
      </div>

      {/* 控制按钮 */}
      <button onClick={togglePlay} className="w-full mb-4 py-2 bg-white text-black rounded-full">
        {isPlaying ? "Pause ⏸" : "Play ▶️"}
      </button>

      {/* 歌曲列表 */}
      <div className="space-y-2">
        <p className="text-sm text-gray-400 mt-2">{Math.floor(currentTime)}s</p>
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={(e) => {
            const time = Number(e.target.value);

            if (audioRef.current) {
              audioRef.current.currentTime = time;
            }

            setCurrentTime(time);
          }}
          className="w-full mb-4"
        />
        {songs.map((song, index) => (
          <button
            key={index}
            onClick={() => playSong(song)}
            className={`w-full text-left p-3 rounded-lg transition ${
              currentSong.title === song.title
                ? "bg-green-500 text-black "
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            {song.title}
            {currentSong.title === song.title && "      --▶Playing"}
          </button>
        ))}
      </div>
    </div>
  );
}
