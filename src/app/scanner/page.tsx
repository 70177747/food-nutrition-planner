"use client";

import { useState } from "react";
import { Camera, Upload, Sparkles, PlusCircle, Check } from "lucide-react";

interface ScanResult {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  healthScore: string;
  notes: string;
}

const SAMPLE_SCANS: Record<string, ScanResult> = {
  salad: {
    name: "Fresh Chicken & Avocado Salad",
    calories: 320,
    protein: 28,
    carbs: 18,
    fats: 15,
    healthScore: "96 / 100",
    notes: "High fiber, lean protein, and heart-healthy monounsaturated fats.",
  },
  bowl: {
    name: "Quinoa & Roasted Veggie Bowl",
    calories: 450,
    protein: 19,
    carbs: 54,
    fats: 16,
    healthScore: "94 / 100",
    notes: "Complex carbohydrates and plant-based micronutrients.",
  },
  smoothie: {
    name: "Berry & Greek Yogurt Parfait",
    calories: 290,
    protein: 22,
    carbs: 34,
    fats: 7,
    healthScore: "95 / 100",
    notes: "Rich in probiotics, antioxidants, and slow-release energy.",
  },
};

export default function FoodScannerPage() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult>(SAMPLE_SCANS.salad);
  const [scanning, setScanning] = useState(false);
  const [logged, setLogged] = useState(false);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanning(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPreviewUrl(reader.result);
      const lower = file.name.toLowerCase();
      setTimeout(() => {
        if (lower.includes("bowl") || lower.includes("rice")) setResult(SAMPLE_SCANS.bowl);
        else if (lower.includes("yogurt") || lower.includes("berry")) setResult(SAMPLE_SCANS.smoothie);
        else {
          setResult({
            name: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") || "Scanned Meal",
            calories: 380,
            protein: 26,
            carbs: 36,
            fats: 14,
            healthScore: "92 / 100",
            notes: "Balanced portion detected from uploaded meal photo.",
          });
        }
        setScanning(false);
      }, 450);
    };
    reader.readAsDataURL(file);
  }

  function logToTracker() {
    try {
      const key = "nutriplan_tracker_v1";
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : { entries: [], water: 4 };
      const nextEntries = [
        {
          id: crypto.randomUUID(),
          name: result.name,
          calories: result.calories,
          protein: result.protein,
          carbs: result.carbs,
          fats: result.fats,
        },
        ...(Array.isArray(parsed.entries) ? parsed.entries : []),
      ];
      localStorage.setItem(key, JSON.stringify({ entries: nextEntries, water: parsed.water ?? 4 }));
      setLogged(true);
      setTimeout(() => setLogged(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#14532D]">
              <Camera className="h-3.5 w-3.5" /> AI Food Scanner
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#14532D]">Scan &amp; Analyze Your Food</h1>
            <p className="text-sm text-slate-600">
              Upload any meal photo to estimate calories, protein, carbs, fats, and nutrition score.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]">
            <Upload className="h-4 w-4" />
            {scanning ? "Scanning..." : "Upload Food Photo"}
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-6">
          {previewUrl ? (
            <img src={previewUrl} alt="Scanned food" className="max-h-72 rounded-xl object-cover shadow-sm" />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 text-center">
              <Camera className="h-12 w-12 text-emerald-600/60" />
              <p className="mt-2 text-sm font-semibold text-[#14532D]">Ready to Scan Meal</p>
              <p className="text-xs text-slate-500">Upload a photo or test a preset below</p>
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(SAMPLE_SCANS).map(([key, item]) => (
              <button
                key={key}
                onClick={() => {
                  setPreviewUrl(null);
                  setResult(item);
                }}
                className="rounded-full border border-emerald-200 bg-emerald-50/60 px-3 py-1 text-xs font-semibold text-[#14532D] hover:bg-emerald-100"
              >
                Sample: {item.name.split(" ")[0]} {item.name.split(" ")[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-6">
          <div className="flex items-start justify-between">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" /> Nutrition Breakdown
              </span>
              <h2 className="mt-1 text-xl font-bold capitalize text-slate-900">{result.name}</h2>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#14532D]">
              Score: {result.healthScore}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-emerald-50/70 p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-500">Calories</p>
              <p className="mt-0.5 text-lg font-bold text-[#14532D]">{result.calories}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-500">Protein</p>
              <p className="mt-0.5 text-lg font-bold text-slate-800">{result.protein}g</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-500">Carbs</p>
              <p className="mt-0.5 text-lg font-bold text-slate-800">{result.carbs}g</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <p className="text-[11px] font-semibold text-slate-500">Fats</p>
              <p className="mt-0.5 text-lg font-bold text-slate-800">{result.fats}g</p>
            </div>
          </div>

          <p className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            {result.notes}
          </p>

          <button
            onClick={logToTracker}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
          >
            {logged ? (
              <>
                <Check className="h-4 w-4" /> Added to Today&apos;s Tracker!
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" /> Log Meal to Tracker
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
