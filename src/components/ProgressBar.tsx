type Props = {
  currentTime: number;
  duration: number;
  setCurrentTime: (time: number) => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  formatTime: (time: number) => string;
};

export default function ProgressBar({
  currentTime,
  duration,
  setCurrentTime,
  audioRef,
  formatTime,
}: Props) {
  return (
    <div className="mb-4">
      <input
        type="range"
        min="0"
        max={duration}
        value={currentTime}
        onChange={(e) => {
          const t = Number(e.target.value);

          if (audioRef.current) {
            audioRef.current.currentTime = t;
          }

          setCurrentTime(t);
        }}
        className="w-full mb-2"
      />

      <div className="flex justify-between text-sm text-gray-300">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
