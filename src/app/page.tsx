import Player from "@/components/Player";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-6">MusicRelax 🎧</h1>

      <p className="text-purple-800 mb-10">Focus. Relax. Sleep. Jazz & LoFi for your mind.</p>

      <button className="px-6 py-3 bg-white text-blue-950 rounded-full">Start Listening</button>
      <Player />
      <p className="text-xs text-gray-400 text-center mt-4">
        Music © Tokyo Music Walker & Ghostrifter Official | CC BY 3.0
      </p>
    </main>
  );
}
