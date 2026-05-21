import { Song } from "@/types/song";

type Props = {
  songs: Song[];
  currentIndex: number;
  isPlaying: boolean;

  playSong: (song: Song, index: number) => void;
  togglePlay: () => void;
};

export default function Controls({ songs, currentIndex, isPlaying, playSong, togglePlay }: Props) {
  return (
    <div className="flex gap-2 mb-4">
      {/* Prev */}
      <button
        onClick={() => {
          if (!songs.length) return;

          const prev = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;

          playSong(songs[prev], prev);
        }}
        className="px-3 py-1 bg-gray-700 rounded"
      >
        ⏮ Prev
      </button>

      {/* Play */}
      <button onClick={togglePlay} className="px-3 py-1 bg-white text-black rounded">
        {isPlaying ? "Pause" : "Play"}
      </button>

      {/* Next */}
      <button
        onClick={() => {
          if (!songs.length) return;

          const next = (currentIndex + 1) % songs.length;

          playSong(songs[next], next);
        }}
        className="px-3 py-1 bg-gray-700 rounded"
      >
        Next ⏭
      </button>
    </div>
  );
}
