"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "student@xtinex.com" && password === "student123") {
      localStorage.setItem("user", JSON.stringify({ name: "Student", email }));
      router.push("/student/dashboard");
    } else if (email === "admin@xtinex.com" && password === "admin123") {
      localStorage.setItem("user", JSON.stringify({ name: "Admin", email }));
      router.push("/student/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-6 text-center">Sign in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full bg-[#0A0E1E] border border-white/10 rounded-lg px-4 py-2.5 text-sm" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full bg-[#0A0E1E] border border-white/10 rounded-lg px-4 py-2.5 text-sm" />
          {error && <p className="text-sm text-[#F5C518]">{error}</p>}
          <button type="submit" className="w-full py-2.5 rounded-full bg-[#3ECBFF] text-[#02030A] font-medium text-sm">Sign In</button>
        </form>
        <div className="mt-6 p-4 rounded-lg border border-white/10 text-xs text-[#B4BCCB]">
          <div>student@xtinex.com / student123</div>
          <div>admin@xtinex.com / admin123</div>
        </div>
      </div>
    </div>
  );
}
