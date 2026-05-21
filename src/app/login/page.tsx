"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // ✅ 简单管理员验证
    if (username === "admin" && password === "123456") {
      // 保存登录状态
      localStorage.setItem("isAdmin", "true");

      // 跳转
      router.push("/add-song");
    } else {
      alert("Wrong username or password");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-xl w-80">
        <h1 className="text-3xl font-bold mb-6">Admin Login</h1>

        {/* username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-gray-800"
        />

        {/* password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded bg-gray-800"
        />

        {/* button */}
        <button
          onClick={handleLogin}
          className="w-full p-3 bg-green-500 text-black font-bold rounded"
        >
          Login
        </button>
      </div>
    </main>
  );
}
