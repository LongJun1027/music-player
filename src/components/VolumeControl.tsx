type Props = {
  volume: number;
  setVolume: (volume: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
};

export default function VolumeControl({ volume, setVolume, audioRef }: Props) {
  return (
    <div className="mb-4">
      <p className="text-sm text-gray-400 mb-1">🔊 Volume</p>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(e) => {
          const v = Number(e.target.value);

          setVolume(v);

          if (audioRef.current) {
            audioRef.current.volume = v;
          }
        }}
        className="w-full"
      />
    </div>
  );
}
