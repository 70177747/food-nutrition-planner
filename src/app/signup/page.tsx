"use client";

import Link from "next/link";
import { useState } from "react";
import { UserPlus, CheckCircle2 } from "lucide-react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [created, setCreated] = useState(false);

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    localStorage.setItem("nutrimate_session", JSON.stringify({ name: name.trim(), email: email.trim() }));
    setCreated(true);
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-emerald-100 bg-white p-8 shadow-sm">
      <div className="flex items-center gap-2 text-[#14532D]">
        <UserPlus className="h-5 w-5 text-[#16A34A]" />
        <h1 className="text-2xl font-bold">Create Your Account</h1>
      </div>
      <p className="mt-1 text-sm text-slate-600">Start personalizing your meal plans and nutrition tracking.</p>

      {created && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-[#14532D]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> Account created for {name}!
          </div>
          <Link href="/profile" className="mt-2 inline-block text-emerald-700 underline">
            Complete Onboarding Profile →
          </Link>
        </div>
      )}

      <form onSubmit={handleSignup} className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600">Full Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-[#16A34A] py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
        >
          Create Account
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-[#16A34A] hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
