"use client";

import Link from "next/link";
import { useState } from "react";
import { LogIn, CheckCircle2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    localStorage.setItem("nutrimate_session", JSON.stringify({ email: email.trim(), loggedInAt: new Date().toISOString() }));
    setStatus(`Signed in as ${email.trim()}. Redirecting to your Profile & Studio...`);
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-emerald-100 bg-white p-8 shadow-sm">
      <div className="flex items-center gap-2 text-[#14532D]">
        <LogIn className="h-5 w-5 text-[#16A34A]" />
        <h1 className="text-2xl font-bold">Sign In to NutriMate AI</h1>
      </div>
      <p className="mt-1 text-sm text-slate-600">Access your saved meal plans, food diary, and preferences.</p>

      {status && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-[#14532D]">
          <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {status}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[#16A34A] py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
        >
          Sign In
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500">
        New to NutriMate AI?{" "}
        <Link href="/signup" className="font-semibold text-[#16A34A] hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
