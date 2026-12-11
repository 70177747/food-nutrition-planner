"use client";

import { useEffect, useState } from "react";
import { UserCheck, ShieldAlert, CheckCircle2 } from "lucide-react";
import {
  BudgetType,
  CuisineType,
  DEFAULT_PROFILE,
  DietType,
  GoalType,
  UserProfile,
} from "@/lib/nutrition";

const ALLERGY_OPTIONS = ["dairy", "eggs", "gluten", "tree_nuts", "fish", "peanuts"];
const STORAGE_KEY = "nutrimate_profile_v1";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [dislikesText, setDislikesText] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UserProfile;
        setProfile(parsed);
        setDislikesText((parsed.dislikes || []).join(", "));
      }
    } catch {
      // ignore
    }
  }, []);

  function toggleAllergy(allergen: string) {
    setProfile((prev) => ({
      ...prev,
      allergies: prev.allergies.includes(allergen)
        ? prev.allergies.filter((a) => a !== allergen)
        : [...prev.allergies, allergen],
    }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const updated: UserProfile = {
      ...profile,
      dislikes: dislikesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setProfile(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2 text-[#14532D]">
          <UserCheck className="h-5 w-5 text-[#16A34A]" />
          <h1 className="text-2xl font-bold">Onboarding &amp; Nutrition Profile</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Set your dietary preferences, Pakistani or International cuisine preference, and allergies. Known allergens are strictly excluded from recommendations.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-5 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600">Display Name</label>
            <input
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Preferred Cuisine</label>
            <select
              value={profile.cuisine}
              onChange={(e) => setProfile({ ...profile, cuisine: e.target.value as CuisineType })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="all">Pakistani &amp; International (Mixed)</option>
              <option value="pakistani">Pakistani Home-Cooked</option>
              <option value="international">International</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Age</label>
            <input
              type="number"
              min={18}
              max={100}
              value={profile.age}
              onChange={(e) => setProfile({ ...profile, age: Number(e.target.value) || 25 })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Height (cm)</label>
            <input
              type="number"
              value={profile.heightCm}
              onChange={(e) => setProfile({ ...profile, heightCm: Number(e.target.value) || 165 })}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Weight (kg, optional)</label>
            <input
              type="number"
              value={profile.weightKg || ""}
              onChange={(e) =>
                setProfile({ ...profile, weightKg: e.target.value ? Number(e.target.value) : undefined })
              }
              placeholder="Optional"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Budget Preference</label>
            <select
              value={profile.budget}
              onChange={(e) => setProfile({ ...profile, budget: e.target.value as BudgetType })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="budget">Budget-Friendly</option>
              <option value="moderate">Moderate</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Dietary Pattern</label>
            <select
              value={profile.diet}
              onChange={(e) => setProfile({ ...profile, diet: e.target.value as DietType })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="balanced">Balanced</option>
              <option value="halal">Halal</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="high_protein">High-Protein</option>
              <option value="low_carb">Low-Carb</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600">Wellness Goal</label>
            <select
              value={profile.goal}
              onChange={(e) => setProfile({ ...profile, goal: e.target.value as GoalType })}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="general_wellness">General Wellness</option>
              <option value="weight_loss">Gentle Weight Management</option>
              <option value="maintenance">Weight Maintenance</option>
              <option value="muscle_gain">Strength &amp; Muscle Support</option>
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14532D]">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-600" /> Known Allergies (Never Recommended)
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALLERGY_OPTIONS.map((al) => (
              <button
                key={al}
                type="button"
                onClick={() => toggleAllergy(al)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                  profile.allergies.includes(al)
                    ? "bg-red-600 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {al.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Disliked Ingredients (comma-separated)
          </label>
          <input
            value={dislikesText}
            onChange={(e) => setDislikesText(e.target.value)}
            placeholder="e.g. mushrooms, olives, bitter gourd"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <label className="flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={profile.consentGiven}
            onChange={(e) => setProfile({ ...profile, consentGiven: e.target.checked })}
            className="mt-0.5 accent-[#16A34A]"
          />
          <span>
            I consent to NutriMate AI using my saved preferences and optional food images to generate estimated meal plans. I understand nutrition values are estimates and not medical advice.
          </span>
        </label>

        <div className="flex items-center justify-between">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
              <CheckCircle2 className="h-4 w-4" /> Profile saved successfully!
            </span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="rounded-xl bg-[#16A34A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
          >
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
