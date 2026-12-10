"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-6 text-center">Create Account</h1>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Full Name" />
          <input type="email" className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Email" />
          <input type="password" className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Password" />
          <button className="w-full py-2.5 rounded-full bg-cyan text-background font-medium text-sm">Register</button>
        </form>
        <p className="text-sm text-muted text-center mt-6">Already have an account? <Link href="/login" className="text-cyan">Sign in</Link></p>
      </div>
    </div>
  );
}
