"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Sparkles, Flame, Utensils, Calendar, MessageSquare, Clock } from "lucide-react";
import {
  calculateDailyTargets,
  DietType,
  generateDailyMealPlan,
  GoalType,
} from "@/lib/nutrition";

export default function MealStudioPage() {
  const [age, setAge] = useState(26);
  const [gender, setGender] = useState<"male" | "female">("female");
  const [weightKg, setWeightKg] = useState(64);
  const [heightCm, setHeightCm] = useState(165);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState<GoalType>("weight_loss");
  const [diet, setDiet] = useState<DietType>("balanced");

  const targets = useMemo(
    () => calculateDailyTargets({ age, gender, weightKg, heightCm, activity, goal }),
    [age, gender, weightKg, heightCm, activity, goal]
  );

  const mealPlan = useMemo(() => generateDailyMealPlan(diet), [diet]);

  const totalPlanCalories = mealPlan.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = mealPlan.reduce((sum, m) => sum + m.protein, 0);
  const totalCarbs = mealPlan.reduce((sum, m) => sum + m.carbs, 0);
  const totalFats = mealPlan.reduce((sum, m) => sum + m.fats, 0);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-[#064E3B] px-6 py-7 text-white shadow-md sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" /> Personalized Nutrition Studio
            </span>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Smart Food &amp; Nutritionist Planner
            </h1>
            <p className="mt-1 text-sm text-emerald-100/90">
              Calculate your daily calorie &amp; macro targets and generate a tailored meal plan in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/tracker"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <Flame className="h-3.5 w-3.5" /> Calorie Tracker
            </Link>
            <Link
              href="/planner"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#064E3B] transition hover:bg-emerald-50"
            >
              <Calendar className="h-3.5 w-3.5" /> Weekly Planner
            </Link>
          </div>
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
                      ? "bg-[#064E3B] text-white"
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

          {/* Calculated Daily Target Card */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#064E3B]">
              Recommended Daily Target
            </p>
            <p className="mt-1 text-2xl font-bold text-[#064E3B]">{targets.calories} kcal / day</p>
            <div className="mt-2 flex gap-4 text-xs font-semibold text-slate-700">
              <span>Protein: {targets.protein}g</span>
              <span>Carbs: {targets.carbs}g</span>
              <span>Fats: {targets.fats}g</span>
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
                <div className="mt-2.5 flex gap-3 text-[11px] font-semibold text-slate-600">
                  <span>Protein: {meal.protein}g</span>
                  <span>Carbs: {meal.carbs}g</span>
                  <span>Fats: {meal.fats}g</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
