"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Settings, Download, Trash2, ShieldCheck, CheckCircle2, Sun, Moon } from "lucide-react";
import { applyThemeMode, ThemeMode } from "@/components/ThemeToggle";

export default function SettingsPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    try {
      const saved = (localStorage.getItem("nutrimate_theme") as ThemeMode) || "dark";
      setTheme(saved);
    } catch {
      // ignore
    }
  }, []);

  function handleThemeChange(mode: ThemeMode) {
    setTheme(mode);
    applyThemeMode(mode);
    setMessage(`Theme switched to ${mode === "dark" ? "Dark" : "Light"} mode.`);
  }

  function handleExportData() {
    const data = {
      profile: JSON.parse(localStorage.getItem("nutrimate_profile_v1") || "null"),
      tracker: JSON.parse(localStorage.getItem("nutriplan_tracker_v1") || "null"),
      weeklyPlan: JSON.parse(localStorage.getItem("nutriplan_weekly_v1") || "null"),
      groceryList: JSON.parse(localStorage.getItem("nutriplan_grocery_v1") || "null"),
      progress: JSON.parse(localStorage.getItem("nutrimate_progress_v1") || "null"),
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nutrimate-ai-my-data.json";
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Your data has been exported as JSON.");
  }

  function handleDeleteAllData() {
    localStorage.removeItem("nutrimate_profile_v1");
    localStorage.removeItem("nutriplan_tracker_v1");
    localStorage.removeItem("nutriplan_weekly_v1");
    localStorage.removeItem("nutriplan_grocery_v1");
    localStorage.removeItem("nutrimate_progress_v1");
    localStorage.removeItem("nutrimate_session");
    setMessage("All local profile, meal logs, and progress data have been deleted.");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[#14532D]">
          <Settings className="h-5 w-5 text-[#16A34A]" />
          <h1 className="text-2xl font-bold">Settings, Privacy &amp; Health Disclaimer</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Manage your profile, export or delete your personal data, and review safety guidelines.
        </p>
      </div>

      {message && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-[#14532D]">
          <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {message}
        </div>
      )}

      <div className="space-y-3 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#14532D]">Appearance (Light / Dark Theme)</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleThemeChange("dark")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              theme === "dark"
                ? "bg-[#14532D] text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Moon className="h-4 w-4" /> Dark Theme (Olive Forest)
          </button>
          <button
            type="button"
            onClick={() => handleThemeChange("light")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              theme === "light"
                ? "bg-lime-600 text-white shadow-sm"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <Sun className="h-4 w-4" /> Light Theme (Warm Ivory)
          </button>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#14532D]">Account &amp; Data Controls</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/profile"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#14532D] hover:bg-emerald-50"
          >
            Edit Profile &amp; Allergies
          </Link>
          <button
            onClick={handleExportData}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#15803D]"
          >
            <Download className="h-4 w-4" /> Download My Data (JSON)
          </button>
          <button
            onClick={handleDeleteAllData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            <Trash2 className="h-4 w-4" /> Delete All My Data
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[#14532D]">
          <ShieldCheck className="h-5 w-5 text-[#16A34A]" />
          <h2 className="text-sm font-bold uppercase tracking-wider">Health &amp; Nutrition Safety Note</h2>
        </div>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-600">
          <li>All calorie, macro, and portion values are estimates and depend on home preparation and serving sizes.</li>
          <li>NutriMate AI does not provide medical diagnoses, disease treatment, or extreme weight-loss plans.</li>
          <li>For pregnancy, minors, chronic conditions, medication-related diets, or eating disorders, please consult a qualified healthcare professional.</li>
        </ul>
      </div>
    </div>
  );
}
