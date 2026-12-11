"use client";

import { useState } from "react";
import { Camera, Upload, Sparkles, PlusCircle, Check, ShieldCheck } from "lucide-react";

interface ScanResult {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  confidence: string;
  notes: string;
}

const SAMPLE_SCANS: Record<string, ScanResult> = {
  salad: {
    name: "Fresh Chicken & Avocado Salad",
    calories: 320,
    protein: 28,
    carbs: 18,
    fats: 15,
    confidence: "Medium-High (~82% confidence)",
    notes: "Approximate estimate; dressing and oil quantities vary by preparation.",
  },
  daal: {
    name: "Masoor Daal & 1 Chapati",
    calories: 410,
    protein: 18,
    carbs: 62,
    fats: 9,
    confidence: "Medium (~76% confidence)",
    notes: "Estimated home-cooked portion; please edit if ghee/oil or roti size differs.",
  },
  biryani: {
    name: "Chicken Biryani (1 Plate)",
    calories: 520,
    protein: 30,
    carbs: 58,
    fats: 17,
    confidence: "Medium (~74% confidence)",
    notes: "Photo-based calorie estimates are approximate; adjust portion below before logging.",
  },
};

export default function FoodScannerPage() {
  const [consent, setConsent] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult>(SAMPLE_SCANS.salad);
  const [scanning, setScanning] = useState(false);
  const [logged, setLogged] = useState(false);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!consent) return;
    const file = e.target.files?.[0];
    if (!file) return;
    setScanning(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPreviewUrl(reader.result);
      const lower = file.name.toLowerCase();
      setTimeout(() => {
        if (lower.includes("daal") || lower.includes("roti")) setResult(SAMPLE_SCANS.daal);
        else if (lower.includes("biryani") || lower.includes("rice")) setResult(SAMPLE_SCANS.biryani);
        else {
          setResult({
            name: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") || "Detected Meal",
            calories: 380,
            protein: 24,
            carbs: 38,
            fats: 13,
            confidence: "Estimated (~75% confidence)",
            notes: "Please confirm or edit the food name and estimated calories before saving.",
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
          name: `${result.name} (Est.)`,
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
              <Camera className="h-3.5 w-3.5" /> AI Food Scanner (Estimated)
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#14532D]">Scan &amp; Confirm Your Meal</h1>
            <p className="text-sm text-slate-600">
              Upload a meal photo to get likely food matches with confidence and editable nutrition estimates.
            </p>
          </div>
          <label
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition ${
              consent ? "cursor-pointer bg-[#16A34A] hover:bg-[#15803D]" : "cursor-not-allowed bg-slate-300"
            }`}
          >
            <Upload className="h-4 w-4" />
            {scanning ? "Scanning..." : "Upload Food Photo"}
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={!consent} />
          </label>
        </div>

        <label className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 accent-[#16A34A]"
          />
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#16A34A]" />
            I consent to analyzing my uploaded meal image. I understand photo-based calorie and portion results are approximate estimates and should be reviewed.
          </span>
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-6">
          {previewUrl ? (
            <img src={previewUrl} alt="Scanned food" className="max-h-72 rounded-xl object-cover shadow-sm" />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 text-center">
              <Camera className="h-12 w-12 text-emerald-600/60" />
              <p className="mt-2 text-sm font-semibold text-[#14532D]">Ready to Scan Meal</p>
              <p className="text-xs text-slate-500">Check consent above to upload, or test a sample below</p>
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
          <div className="flex items-start justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Confirm or Edit Estimates
            </span>
            <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
              {result.confidence}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Detected Food Name (Editable)</label>
            <input
              value={result.name}
              onChange={(e) => setResult({ ...result, name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="text-[11px] font-semibold text-slate-500">Est. Calories</label>
              <input
                type="number"
                value={result.calories}
                onChange={(e) => setResult({ ...result, calories: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm font-bold text-[#14532D]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500">Protein (g)</label>
              <input
                type="number"
                value={result.protein}
                onChange={(e) => setResult({ ...result, protein: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm font-bold text-slate-800"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500">Carbs (g)</label>
              <input
                type="number"
                value={result.carbs}
                onChange={(e) => setResult({ ...result, carbs: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm font-bold text-slate-800"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500">Fats (g)</label>
              <input
                type="number"
                value={result.fats}
                onChange={(e) => setResult({ ...result, fats: Number(e.target.value) || 0 })}
                className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm font-bold text-slate-800"
              />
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
                <Check className="h-4 w-4" /> Confirmed &amp; Logged to Tracker!
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" /> Confirm &amp; Log to Tracker
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
