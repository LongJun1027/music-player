"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSongPage() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const [theme, setTheme] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const handleLogout = () => {
    // 删除登录状态
    localStorage.removeItem("isAdmin");

    // 跳转回登录页
    router.push("/login");
  };
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    // ❌ 没登录
    if (isAdmin !== "true") {
      router.push("/login");
    }
  }, [router]);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      await fetch("/api/songs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          url,
          image,
          theme,
        }),
      });

      alert("Song created!");

      setTitle("");
      setUrl("");
      setImage("");
      setTheme("");
    } catch (err) {
      alert("Error creating song");
    }

    setLoading(false);
    window.location.href = "/";
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl mb-6">Add Song 🎵</h1>

      <div className="flex flex-col gap-4 max-w-md">
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-3 bg-gray-800 rounded"
        />

        <input
          placeholder="Song URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="p-3 bg-gray-800 rounded"
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="p-3 bg-gray-800 rounded"
        />

        <input
          placeholder="Theme"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="p-3 bg-gray-800 rounded"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="p-3 bg-green-500 rounded text-black font-bold disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Song"}
        </button>
        <button onClick={handleLogout} className="mb-4 bg-red-500 px-4 py-2 rounded text-white">
          Logout
        </button>
      </div>
    </main>
  );
}
