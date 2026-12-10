"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-cyan font-semibold">XORA FUTURES EDGE</div>
          <h1 className="text-2xl font-semibold mt-2">Sign in</h1>
        </div>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cyan" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-cyan" />
          <button type="submit" className="w-full py-2.5 rounded-full bg-cyan text-background font-medium text-sm">Sign In</button>
        </form>
        <p className="text-sm text-muted text-center mt-6">No account? <Link href="/register" className="text-cyan">Register</Link></p>
      </div>
    </div>
  );
}
