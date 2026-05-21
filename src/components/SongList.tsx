import { Song } from "@/types/song";

type Props = {
  songs: Song[];
  currentSong: Song | null;
  playSong: (song: Song, index: number) => void;
  favorites: string[];
  toggleFavorite: (title: string) => void;

  onDelete: (id: number) => void;
  onEdit: (song: Song) => void;
};

export default function SongList({
  songs,
  currentSong,
  playSong,
  favorites,
  toggleFavorite,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="flex flex-col gap-2 mt-4">
      {songs.map((song, index) => (
        <div
          key={song.id}
          onClick={() => playSong(song, index)}
          className={`p-3 rounded flex justify-between items-center cursor-pointer ${
            currentSong?.id === song.id ? "bg-gray-800 text-white" : "bg-white/10 text-white"
          }`}
        >
          <span>{song.title}</span>

          <div className="flex gap-3 items-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(song.title);
              }}
            >
              {favorites.includes(song.title) ? "❤️" : "🤍"}
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(song);
              }}
              className="text-blue-400"
            >
              ✏️
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(song.id);
              }}
              className="text-red-500"
            >
              ❌
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
