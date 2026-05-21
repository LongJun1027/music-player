import Image from "next/image";
import { Song } from "@/types/song";

type Props = {
  currentSong: Song | null;
};

export default function CurrentSongCard({ currentSong }: Props) {
  return (
    <div className="mb-4">
      <Image
        src={currentSong?.image || "/images/default.jpg"}
        alt=""
        width={120}
        height={120}
        className="rounded-lg"
      />

      <p className="text-gray-400 text-sm">Now Playing</p>

      <p className="text-green-400 font-bold">{currentSong?.title || "No song"}</p>
    </div>
  );
}
