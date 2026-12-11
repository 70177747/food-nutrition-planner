"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Sparkles,
  Flame,
  Utensils,
  Calendar,
  MessageSquare,
  Clock,
  RefreshCw,
  Check,
  PlusCircle,
  Droplets,
  Activity,
} from "lucide-react";
import {
  calculateDailyTargets,
  DietType,
  GoalType,
  MEAL_DATABASE,
  MealItem,
} from "@/lib/nutrition";

const SLOTS: Array<MealItem["slot"]> = ["Breakfast", "Lunch", "Snack", "Dinner"];

export default function MealStudioPage() {
  const [age, setAge] = useState(26);
  const [gender, setGender] = useState<"male" | "female">("female");
  const [weightKg, setWeightKg] = useState(64);
  const [heightCm, setHeightCm] = useState(165);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState<GoalType>("weight_loss");
  const [diet, setDiet] = useState<DietType>("balanced");

  const [slotIndex, setSlotIndex] = useState<Record<string, number>>({
    Breakfast: 0,
    Lunch: 0,
    Snack: 0,
    Dinner: 0,
  });
  const [loggedIds, setLoggedIds] = useState<Record<string, boolean>>({});

  const targets = useMemo(
    () => calculateDailyTargets({ age, gender, weightKg, heightCm, activity, goal }),
    [age, gender, weightKg, heightCm, activity, goal]
  );

  const bmi = useMemo(() => {
    const hM = Math.max(1, heightCm) / 100;
    return (weightKg / (hM * hM)).toFixed(1);
  }, [weightKg, heightCm]);

  const waterLiters = useMemo(() => (weightKg * 0.033).toFixed(1), [weightKg]);

  const mealPlan = useMemo(() => {
    return SLOTS.map((slot) => {
      const options = MEAL_DATABASE.filter((m) => m.slot === slot && m.diet.includes(diet));
      const pool = options.length > 0 ? options : MEAL_DATABASE.filter((m) => m.slot === slot);
      const idx = (slotIndex[slot] || 0) % pool.length;
      return pool[idx];
    });
  }, [diet, slotIndex]);

  const totalPlanCalories = mealPlan.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = mealPlan.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = mealPlan.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = mealPlan.reduce((sum, m) => sum + m.fats, 0);

  function swapMeal(slot: MealItem["slot"]) {
    setSlotIndex((prev) => ({ ...prev, [slot]: (prev[slot] || 0) + 1 }));
  }

  function logMealToTracker(meal: MealItem) {
    try {
      const key = "nutriplan_tracker_v1";
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : { entries: [], water: 4 };
      const nextEntries = [
        {
          id: crypto.randomUUID(),
          name: meal.name,
          calories: meal.calories,
          protein: meal.protein,
          carbs: meal.carbs,
          fats: meal.fats,
        },
        ...(Array.isArray(parsed.entries) ? parsed.entries : []),
      ];
      localStorage.setItem(key, JSON.stringify({ entries: nextEntries, water: parsed.water ?? 4 }));
      setLoggedIds((prev) => ({ ...prev, [meal.id]: true }));
      setTimeout(() => {
        setLoggedIds((prev) => ({ ...prev, [meal.id]: false }));
      }, 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      {/* Clinical Wellness Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-[#064E3B] to-[#047857] px-6 py-7 text-white shadow-md sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-100">
              <Sparkles className="h-3.5 w-3.5" /> Clinical-Grade Nutrition Studio
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              NutriPlan AI – Food &amp; Nutritionist Planner
            </h1>
            <p className="mt-1 text-sm text-emerald-50/90">
              Calculate your exact daily targets, swap personalized meals, and track every calorie effortlessly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/tracker"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
            >
              <Flame className="h-3.5 w-3.5" /> Calorie Tracker
            </Link>
            <Link
              href="/planner"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#064E3B] shadow-sm transition hover:bg-emerald-50"
            >
              <Calendar className="h-3.5 w-3.5" /> Weekly Planner
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Health Metrics Bar */}
      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Daily Target</p>
          <p className="mt-1 text-2xl font-bold text-[#064E3B]">{targets.calories} kcal</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Macro Split</p>
          <p className="mt-1 text-sm font-bold text-slate-800">
            {targets.protein}g P · {targets.carbs}g C · {targets.fats}g F
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <Activity className="h-3.5 w-3.5 text-emerald-600" /> Estimated BMI
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{bmi}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <Droplets className="h-3.5 w-3.5 text-emerald-600" /> Hydration Goal
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{waterLiters} L / day</p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Profile & Goal Controls */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="text-base font-bold text-[#064E3B]">1. Your Profile &amp; Goal</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as "male" | "female")}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Age</label>
              <input
                type="number"
                min={14}
                max={95}
                value={age}
                onChange={(e) => setAge(Number(e.target.value) || 25)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Weight (kg)</label>
              <input
                type="number"
                min={35}
                max={200}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value) || 65)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Height (cm)</label>
              <input
                type="number"
                min={120}
                max={220}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value) || 165)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Activity Level</label>
            <select
              value={activity}
              onChange={(e) => setActivity(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
            >
              <option value={1.2}>Sedentary (Desk job)</option>
              <option value={1.375}>Lightly Active (1–3 days/wk)</option>
              <option value={1.55}>Moderately Active (3–5 days/wk)</option>
              <option value={1.725}>Very Active (6–7 days/wk)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Health Goal</label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {[
                { id: "weight_loss", label: "Weight Loss" },
                { id: "maintenance", label: "Maintenance" },
                { id: "muscle_gain", label: "Muscle Gain" },
                { id: "diabetes_friendly", label: "Blood Sugar Care" },
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id as GoalType)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    goal === g.id
                      ? "bg-[#064E3B] text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Dietary Preference</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {[
                { id: "balanced", label: "Balanced" },
                { id: "high_protein", label: "High-Protein" },
                { id: "vegetarian", label: "Vegetarian" },
                { id: "low_carb", label: "Low-Carb" },
              ].map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDiet(d.id as DietType)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    diet === d.id
                      ? "bg-[#064E3B] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Generated Daily Meal Plan */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#064E3B]">Today&apos;s Personalized Meal Plan</h2>
              <p className="text-xs text-slate-500">
                Plan Totals: {totalPlanCalories} kcal · {totalProtein}g P · {totalCarbs}g C · {totalFats}g F
              </p>
            </div>
            <Link
              href="/assistant"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-emerald-50"
            >
              <MessageSquare className="h-3.5 w-3.5" /> Ask Nutritionist
            </Link>
          </div>

          <div className="space-y-3">
            {mealPlan.map((meal) => (
              <div
                key={meal.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-emerald-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#064E3B]">
                      <Utensils className="h-3 w-3" /> {meal.slot}
                    </span>
                    <h3 className="mt-1.5 text-base font-semibold text-slate-900">{meal.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-[#064E3B]">{meal.calories} kcal</span>
                    <p className="flex items-center justify-end gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" /> {meal.prepMinutes} min
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  <span className="font-semibold">Ingredients:</span> {meal.ingredients.join(" · ")}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                  <div className="flex gap-3 text-[11px] font-semibold text-slate-600">
                    <span>Protein: {meal.protein}g</span>
                    <span>Carbs: {meal.carbs}g</span>
                    <span>Fats: {meal.fats}g</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => swapMeal(meal.slot)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <RefreshCw className="h-3 w-3" /> Swap
                    </button>
                    <button
                      onClick={() => logMealToTracker(meal)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#064E3B] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-900"
                    >
                      {loggedIds[meal.id] ? (
                        <>
                          <Check className="h-3 w-3" /> Logged
                        </>
                      ) : (
                        <>
                          <PlusCircle className="h-3 w-3" /> Log Meal
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
