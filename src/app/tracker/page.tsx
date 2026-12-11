"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Droplets, Flame } from "lucide-react";
import { MEAL_DATABASE } from "@/lib/nutrition";

interface LoggedEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

const STORAGE_KEY = "nutriplan_tracker_v1";

export default function TrackerPage() {
  const [entries, setEntries] = useState<LoggedEntry[]>([
    { id: "init-1", name: "Greek Yogurt Parfait with Berries & Chia", calories: 340, protein: 24, carbs: 38, fats: 9 },
  ]);
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [customName, setCustomName] = useState("");
  const [customCal, setCustomCal] = useState("250");
  const [customProtein, setCustomProtein] = useState("15");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.entries)) setEntries(parsed.entries);
        if (typeof parsed.water === "number") setWaterGlasses(parsed.water);
      }
    } catch {
      // ignore
    }
  }, []);

  function saveState(nextEntries: LoggedEntry[], nextWater: number) {
    setEntries(nextEntries);
    setWaterGlasses(nextWater);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ entries: nextEntries, water: nextWater }));
    } catch {
      // ignore
    }
  }

  function addCustom(e: React.FormEvent) {
    e.preventDefault();
    if (!customName.trim()) return;
    const next: LoggedEntry = {
      id: crypto.randomUUID(),
      name: customName.trim(),
      calories: Math.max(0, Number(customCal) || 0),
      protein: Math.max(0, Number(customProtein) || 0),
      carbs: 20,
      fats: 8,
    };
    saveState([next, ...entries], waterGlasses);
    setCustomName("");
  }

  function quickAdd(mealId: string) {
    const found = MEAL_DATABASE.find((m) => m.id === mealId);
    if (!found) return;
    saveState(
      [
        {
          id: crypto.randomUUID(),
          name: found.name,
          calories: found.calories,
          protein: found.protein,
          carbs: found.carbs,
          fats: found.fats,
        },
        ...entries,
      ],
      waterGlasses
    );
  }

  const totalCal = entries.reduce((s, e) => s + e.calories, 0);
  const totalProtein = entries.reduce((s, e) => s + e.protein, 0);
  const totalCarbs = entries.reduce((s, e) => s + e.carbs, 0);
  const totalFats = entries.reduce((s, e) => s + e.fats, 0);
  const calPercent = Math.min(100, Math.round((totalCal / 2000) * 100));

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#064E3B]">
              <Flame className="h-6 w-6" /> Food &amp; Calorie Tracker
            </h1>
            <p className="text-sm text-slate-600">Track your daily calories, macros, and water intake.</p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5">
            <Droplets className="h-5 w-5 text-emerald-700" />
            <div>
              <p className="text-xs font-semibold text-[#064E3B]">Water: {waterGlasses} / 8 glasses</p>
              <div className="mt-1 flex gap-2">
                <button
                  onClick={() => saveState(entries, Math.max(0, waterGlasses - 1))}
                  className="rounded bg-white px-2 text-xs font-bold text-[#064E3B] shadow-sm"
                >
                  -
                </button>
                <button
                  onClick={() => saveState(entries, Math.min(16, waterGlasses + 1))}
                  className="rounded bg-[#064E3B] px-2 text-xs font-bold text-white shadow-sm"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>{totalCal} / 2000 kcal</span>
            <span>Protein: {totalProtein}g · Carbs: {totalCarbs}g · Fats: {totalFats}g</span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#064E3B] transition-all"
              style={{ width: `${calPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={addCustom}
          className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#064E3B]">Log Custom Food</h2>
          <input
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="Food name (e.g. Boiled Eggs)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-slate-500">Calories</label>
              <input
                type="number"
                value={customCal}
                onChange={(e) => setCustomCal(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Protein (g)</label>
              <input
                type="number"
                value={customProtein}
                onChange={(e) => setCustomProtein(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            <Plus className="h-4 w-4" /> Add Food
          </button>

          <div className="border-t border-slate-100 pt-3">
            <p className="text-xs font-semibold text-slate-500">Quick Add Healthy Meals:</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MEAL_DATABASE.slice(0, 5).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => quickAdd(m.id)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-[#064E3B] hover:bg-emerald-50"
                >
                  + {m.name.split(" ").slice(0, 3).join(" ")}
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#064E3B]">Today&apos;s Food Log</h2>
          {entries.length === 0 ? (
            <p className="text-sm text-slate-400">No meals logged yet today.</p>
          ) : (
            <ul className="space-y-2">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-800">{entry.name}</p>
                    <p className="text-xs text-slate-500">
                      {entry.calories} kcal · {entry.protein}g protein
                    </p>
                  </div>
                  <button
                    onClick={() => saveState(entries.filter((i) => i.id !== entry.id), waterGlasses)}
                    className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
