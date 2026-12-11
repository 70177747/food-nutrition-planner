"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Calendar,
  BarChart3,
  Camera,
  ShoppingCart,
  MessageSquare,
  TrendingUp,
  Utensils,
  Clock,
  RefreshCw,
  PlusCircle,
  Check,
  Sparkles,
} from "lucide-react";
import { NutriLogo } from "@/components/Logo";
import {
  calculateDailyTargets,
  DietType,
  GoalType,
  MEAL_DATABASE,
  MealItem,
} from "@/lib/nutrition";

const SLOTS: Array<MealItem["slot"]> = ["Breakfast", "Lunch", "Snack", "Dinner"];

export default function NutriMateHomePage() {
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

  const mealPlan = useMemo(() => {
    return SLOTS.map((slot) => {
      const options = MEAL_DATABASE.filter((m) => m.slot === slot && m.diet.includes(diet));
      const pool = options.length > 0 ? options : MEAL_DATABASE.filter((m) => m.slot === slot);
      const idx = (slotIndex[slot] || 0) % pool.length;
      return pool[idx];
    });
  }, [diet, slotIndex]);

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
      setTimeout(() => setLoggedIds((prev) => ({ ...prev, [meal.id]: false })), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-8">
      {/* Top NutriMate AI Dark Banner */}
      <section className="rounded-2xl border border-emerald-700/50 bg-gradient-to-r from-[#07261E] via-[#064E3B] to-[#07261E] p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <NutriLogo className="h-14 w-14 shadow-md" />
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                NutriMate <span className="text-emerald-400">AI</span>
              </h1>
              <p className="text-sm font-medium text-emerald-100">
                Your Personal AI Nutrition Planner
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-emerald-300">
                Plan · Track · Eat Healthy · Live Better
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="rounded-xl border border-emerald-500/30 bg-[#051813]/80 px-4 py-2.5 text-right shadow-sm">
              <p className="text-xs font-bold text-white">Smart Nutrition.</p>
              <p className="text-xs font-semibold text-emerald-400">Healthier You. 💚</p>
            </div>
            <Link
              href="/coach"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-emerald-400"
            >
              Tell AI Your Goal → Get Diet + Exercise Plan
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Core Feature Cards (Matching Reference Layout) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. AI Meal Planner */}
        <Link
          href="/planner"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <Calendar className="h-4 w-4 text-[#16A34A]" /> AI Meal Planner
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Personalized 7-day meal plans</p>
          </div>
          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-slate-500">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span key={d} className="rounded bg-white py-1 text-[#14532D] shadow-2xs">
                  {d}
                </span>
              ))}
            </div>
            <p className="mt-2 text-center text-[11px] font-semibold text-emerald-700">
              Open 7-Day Schedule →
            </p>
          </div>
        </Link>

        {/* 2. Nutrition Tracker */}
        <Link
          href="/tracker"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <BarChart3 className="h-4 w-4 text-[#16A34A]" /> Nutrition Tracker
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Track calories &amp; nutrients</p>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
            <svg viewBox="0 0 80 80" className="h-16 w-16">
              <circle cx="40" cy="40" r="30" fill="none" stroke="#E2E8F0" strokeWidth="10" />
              <circle
                cx="40"
                cy="40"
                r="30"
                fill="none"
                stroke="#16A34A"
                strokeWidth="10"
                strokeDasharray="130 190"
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
              />
              <text x="40" y="38" textAnchor="middle" className="fill-[#14532D] text-[12px] font-bold">
                {targets.calories}
              </text>
              <text x="40" y="50" textAnchor="middle" className="fill-slate-400 text-[8px]">
                Cal
              </text>
            </svg>
            <div className="space-y-1 text-[11px] font-semibold text-slate-600">
              <p className="text-amber-600">● Protein 28%</p>
              <p className="text-sky-600">● Carbs 42%</p>
              <p className="text-emerald-600">● Fats 30%</p>
            </div>
          </div>
        </Link>

        {/* 3. Food Scanner */}
        <Link
          href="/scanner"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <Camera className="h-4 w-4 text-[#16A34A]" /> Food Scanner
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Scan &amp; analyze food photos</p>
          </div>
          <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-center">
            <span className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#14532D] shadow-2xs">
              🥗 Salad · 320 kcal
            </span>
            <span className="mt-2 text-[11px] font-semibold text-emerald-700">
              Scan Meal Photo →
            </span>
          </div>
        </Link>

        {/* 4. Smart Grocery List */}
        <Link
          href="/grocery"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <ShoppingCart className="h-4 w-4 text-[#16A34A]" /> Smart Grocery List
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Get organized shopping list</p>
          </div>
          <div className="mt-3 space-y-1 text-xs text-slate-600">
            <p>☑ Tomatoes &amp; Spinach</p>
            <p>☑ Chicken Breast</p>
            <p>☐ Brown Rice</p>
            <span className="mt-2 block rounded-lg bg-[#16A34A] py-1.5 text-center text-xs font-semibold text-white">
              Open Grocery List
            </span>
          </div>
        </Link>

        {/* 5. AI Nutrition Assistant */}
        <Link
          href="/assistant"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <MessageSquare className="h-4 w-4 text-[#16A34A]" /> AI Nutrition Assistant
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Ask anything about food</p>
          </div>
          <div className="mt-3 space-y-2 text-[11px]">
            <div className="ml-auto w-fit rounded-xl bg-emerald-50 px-3 py-1.5 font-medium text-[#14532D]">
              What should I eat for breakfast?
            </div>
            <div className="w-fit rounded-xl border border-slate-100 bg-slate-50 px-3 py-1.5 text-slate-600">
              🤖 Try Greek yogurt with fruits &amp; nuts!
            </div>
          </div>
        </Link>

        {/* 6. Track Progress */}
        <Link
          href="/tracker"
          className="group flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:border-emerald-400 hover:shadow-md"
        >
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
              <TrendingUp className="h-4 w-4 text-[#16A34A]" /> Track Progress
            </div>
            <p className="mt-0.5 text-xs text-slate-500">See your improvements</p>
          </div>
          <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-center">
            <svg viewBox="0 0 180 48" className="mx-auto h-10 w-full">
              <polyline
                fill="none"
                stroke="#16A34A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="10,38 45,30 80,32 115,20 150,14 170,8"
              />
            </svg>
            <p className="text-sm font-bold text-[#14532D]">-2.5 kg</p>
            <p className="text-[10px] text-slate-500">This Month</p>
          </div>
        </Link>
      </section>

      {/* Interactive Nutrition Calculator & Daily Meal Studio */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#14532D]">
            <Sparkles className="h-4 w-4 text-[#16A34A]" /> Calorie &amp; Macro Calculator
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as "male" | "female")}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value) || 25)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Weight (kg)</label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value) || 64)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500">Height (cm)</label>
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value) || 165)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Activity</label>
            <select
              value={activity}
              onChange={(e) => setActivity(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value={1.2}>Sedentary</option>
              <option value={1.375}>Lightly Active</option>
              <option value={1.55}>Moderately Active</option>
              <option value={1.725}>Very Active</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500">Goal &amp; Diet</label>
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
                      ? "bg-[#16A34A] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[
                { id: "balanced", label: "Balanced" },
                { id: "high_protein", label: "High-Protein" },
                { id: "vegetarian", label: "Vegetarian" },
                { id: "low_carb", label: "Low-Carb" },
              ].map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDiet(d.id as DietType)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    diet === d.id
                      ? "bg-[#14532D] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-bold uppercase text-[#14532D]">Daily Target</p>
            <p className="text-2xl font-bold text-[#14532D]">{targets.calories} kcal / day</p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              Protein: {targets.protein}g · Carbs: {targets.carbs}g · Fats: {targets.fats}g
            </p>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-7">
          <h2 className="text-lg font-bold text-[#14532D]">Today&apos;s Personalized Meal Plan</h2>
          {mealPlan.map((meal) => (
            <div
              key={meal.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-emerald-300"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#14532D]">
                    <Utensils className="h-3 w-3" /> {meal.slot}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">{meal.name}</h3>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-[#16A34A]">{meal.calories} kcal</span>
                  <p className="flex items-center justify-end gap-1 text-[11px] text-slate-500">
                    <Clock className="h-3 w-3" /> {meal.prepMinutes}m
                  </p>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-500">
                  {meal.protein}g P · {meal.carbs}g C · {meal.fats}g F
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => swapMeal(meal.slot)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <RefreshCw className="h-3 w-3" /> Swap
                  </button>
                  <button
                    onClick={() => logMealToTracker(meal)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#16A34A] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#15803D]"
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
      </section>
    </div>
  );
}
