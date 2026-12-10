"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const DEMO_USERS = [
  { email: "student@xtinex.com", password: "student123", name: "Student" },
  { email: "admin@xtinex.com", password: "admin123", name: "Admin" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = DEMO_USERS.find((u) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("user", JSON.stringify({ email: user.email, name: user.name }));
      router.push("/student/dashboard");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-cyan font-semibold tracking-tight">XORA FUTURES EDGE</div>
          <h1 className="text-2xl font-semibold mt-2">Sign in</h1>
        </div>
        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cyan" placeholder="student@xtinex.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cyan" />
          </div>
          {error && <p className="text-sm text-yellow">{error}</p>}
          <button type="submit" className="w-full py-2.5 rounded-full bg-cyan text-background font-medium text-sm">Sign In</button>
        </form>
        <div className="mt-8 p-4 rounded-xl border border-border bg-card/50 text-sm">
          <div className="text-muted mb-2">Demo credentials:</div>
          <div className="font-mono text-xs space-y-1">
            <div>student@xtinex.com / student123</div>
            <div>admin@xtinex.com / admin123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
