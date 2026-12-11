"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Droplets, Plus, HeartHandshake } from "lucide-react";

interface ProgressEntry {
  id: string;
  date: string;
  weightKg?: number;
  waterGlasses: number;
  habitNote: string;
}

const STORAGE_KEY = "nutrimate_progress_v1";

const DEFAULT_LOGS: ProgressEntry[] = [
  { id: "p1", date: "Week 1", weightKg: 66.5, waterGlasses: 6, habitNote: "Added 1 bowl of salad with lunch" },
  { id: "p2", date: "Week 2", weightKg: 65.8, waterGlasses: 7, habitNote: "Swapped sugary drinks for water" },
  { id: "p3", date: "Week 3", weightKg: 65.0, waterGlasses: 8, habitNote: "Consistent home-cooked daal & roti" },
  { id: "p4", date: "Week 4", weightKg: 64.0, waterGlasses: 8, habitNote: "20-minute daily evening walk" },
];

export default function ProgressPage() {
  const [logs, setLogs] = useState<ProgressEntry[]>(DEFAULT_LOGS);
  const [weightInput, setWeightInput] = useState("");
  const [waterInput, setWaterInput] = useState("8");
  const [habitInput, setHabitInput] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLogs(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  function addEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!habitInput.trim() && !weightInput.trim()) return;
    const next: ProgressEntry = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      weightKg: weightInput ? Number(weightInput) : undefined,
      waterGlasses: Number(waterInput) || 6,
      habitNote: habitInput.trim() || "Healthy meal check-in",
    };
    const updated = [...logs, next];
    setLogs(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setWeightInput("");
    setHabitInput("");
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[#14532D]">
          <TrendingUp className="h-5 w-5 text-[#16A34A]" />
          <h1 className="text-2xl font-bold">Optional Progress &amp; Habit Tracker</h1>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
          <HeartHandshake className="h-4 w-4 text-emerald-600" />
          Supportive, sustainable habit tracking—weight logging is completely optional.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={addEntry}
          className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-5"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#14532D]">Log a Check-In</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Weight (kg, optional)</label>
            <input
              type="number"
              step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              placeholder="Leave blank to skip"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Water (glasses)</label>
            <input
              type="number"
              min={0}
              max={20}
              value={waterInput}
              onChange={(e) => setWaterInput(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Positive Habit Note</label>
            <input
              value={habitInput}
              onChange={(e) => setHabitInput(e.target.value)}
              placeholder="e.g. Ate a balanced home-cooked lunch"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
          >
            <Plus className="h-4 w-4" /> Save Check-In
          </button>
        </form>

        <div className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-7">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#14532D]">Recent Habit &amp; Hydration History</h2>
          <ul className="space-y-2.5">
            {logs.map((log) => (
              <li
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-slate-800">{log.habitNote}</p>
                  <p className="text-xs text-slate-500">{log.date}</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[#14532D]">
                    <Droplets className="h-3.5 w-3.5 text-emerald-600" /> {log.waterGlasses} glasses
                  </span>
                  {log.weightKg && (
                    <span className="rounded-full bg-white px-2.5 py-1 text-slate-700 shadow-2xs">
                      {log.weightKg} kg
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
