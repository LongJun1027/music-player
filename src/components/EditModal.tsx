import { Song } from "@/types/song";

type Props = {
  editingSong: Song;

  setEditingSong: (song: Song | null) => void;

  updateSong: (song: Song) => void;
};

export default function EditModal({ editingSong, setEditingSong, updateSong }: Props) {
  return (
    <div className="fixed top-10 right-10 bg-black p-4 w-80 text-white rounded-xl shadow-xl">
      <h2 className="text-xl font-bold mb-4">Edit Song</h2>

      {/* title */}
      <input
        className="w-full p-2 mb-2 text-black rounded"
        value={editingSong.title}
        onChange={(e) =>
          setEditingSong({
            ...editingSong,
            title: e.target.value,
          })
        }
      />

      {/* url */}
      <input
        className="w-full p-2 mb-2 text-black rounded"
        value={editingSong.url}
        onChange={(e) =>
          setEditingSong({
            ...editingSong,
            url: e.target.value,
          })
        }
      />

      {/* image */}
      <input
        className="w-full p-2 mb-2 text-black rounded"
        value={editingSong.image}
        onChange={(e) =>
          setEditingSong({
            ...editingSong,
            image: e.target.value,
          })
        }
      />

      {/* theme */}
      <input
        className="w-full p-2 mb-4 text-black rounded"
        value={editingSong.theme}
        onChange={(e) =>
          setEditingSong({
            ...editingSong,
            theme: e.target.value,
          })
        }
      />

      {/* buttons */}
      <div className="flex gap-2">
        <button onClick={() => updateSong(editingSong)} className="bg-green-500 px-3 py-1 rounded">
          Save
        </button>

        <button onClick={() => setEditingSong(null)} className="bg-gray-500 px-3 py-1 rounded">
          Cancel
        </button>
      </div>
    </div>
  );
}
