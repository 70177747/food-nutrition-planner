"use client";

import { useEffect, useState } from "react";
import {
  Sparkles,
  Dumbbell,
  Utensils,
  CheckSquare,
  Square,
  Wand2,
  ShieldAlert,
} from "lucide-react";
import { MEAL_DATABASE, MealItem } from "@/lib/nutrition";

interface ExerciseStep {
  id: string;
  name: string;
  duration: string;
  focus: string;
}

interface GeneratedPlan {
  summary: string;
  safetyNote?: string;
  meals: MealItem[];
  exercises: ExerciseStep[];
}

const ISSUE_CHIPS = [
  "Weight loss & belly fat",
  "Muscle gain & strength",
  "Low energy & stamina",
  "Desk job & posture",
  "Healthy home-cooked Pakistani diet",
];

const STORAGE_KEY = "nutrimate_coach_plan_v1";

function buildCoachPlan(issueText: string, workoutMinutes: string, cuisine: string): GeneratedPlan {
  const q = issueText.toLowerCase();
  const isMedical = /diabet|pregnan|thyroid|pcos|heart|bp|blood pressure|disease|pain/.test(q);
  const isMuscle = /muscle|gain|weight gain|bulk|strength|thin|kamzor/.test(q);
  const isEnergy = /tired|fatigue|energy|stamina|weak|lazy/.test(q);

  const pool =
    cuisine === "pakistani"
      ? MEAL_DATABASE.filter((m) => m.cuisine === "pakistani")
      : cuisine === "international"
      ? MEAL_DATABASE.filter((m) => m.cuisine === "international")
      : MEAL_DATABASE;

  const pick = (slot: MealItem["slot"]) => {
    const slotItems = pool.filter((m) => m.slot === slot);
    if (isMuscle) {
      return [...slotItems].sort((a, b) => b.protein - a.protein)[0] || MEAL_DATABASE.find((m) => m.slot === slot)!;
    }
    return slotItems[0] || MEAL_DATABASE.find((m) => m.slot === slot)!;
  };

  const meals = [pick("Breakfast"), pick("Lunch"), pick("Snack"), pick("Dinner")];

  let exercises: ExerciseStep[];
  let summary: string;

  if (isMuscle) {
    summary = "Strength & High-Protein Plan: Focused on protein-rich meals and resistance exercises.";
    exercises = [
      { id: "ex1", name: "Dynamic Arm & Shoulder Warm-Up", duration: "5 min", focus: "Mobility" },
      { id: "ex2", name: "Push-Ups & Bodyweight Squats (3 sets x 12)", duration: "15 min", focus: "Strength" },
      { id: "ex3", name: "Plank Hold & Lunges (3 sets)", duration: "10 min", focus: "Core & Legs" },
    ];
  } else if (isEnergy) {
    summary = "Energy & Stamina Plan: Balanced complex carbs, hydration, and light invigorating movement.";
    exercises = [
      { id: "ex1", name: "Morning Stretching & Deep Breathing", duration: "5 min", focus: "Circulation" },
      { id: "ex2", name: "Brisk Outdoor or Indoor Walk", duration: `${workoutMinutes} min`, focus: "Cardio" },
      { id: "ex3", name: "Light Yoga / Back Mobility", duration: "8 min", focus: "Recovery" },
    ];
  } else {
    summary = "Fat-Burn & Balanced Nutrition Plan: High-fibre meals with steady cardio & core movement.";
    exercises = [
      { id: "ex1", name: "Warm-Up March & Joint Rolls", duration: "5 min", focus: "Warm-Up" },
      { id: "ex2", name: "Brisk Walk / Jogging or Cycling", duration: `${workoutMinutes} min`, focus: "Fat Burn" },
      { id: "ex3", name: "Squats, Glute Bridges & Plank (2 sets)", duration: "10 min", focus: "Toning & Core" },
    ];
  }

  return {
    summary,
    safetyNote: isMedical
      ? "Note: Because you mentioned a health/medical concern, please confirm this diet & exercise routine with your doctor or registered dietitian."
      : undefined,
    meals,
    exercises,
  };
}

export default function CoachPage() {
  const [issue, setIssue] = useState("Weight loss & belly fat, prefer Pakistani home-cooked food");
  const [workoutMinutes, setWorkoutMinutes] = useState("30");
  const [cuisine, setCuisine] = useState("all");
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.plan) setPlan(parsed.plan);
        if (parsed.checked) setChecked(parsed.checked);
        return;
      }
    } catch {
      // ignore
    }
    setPlan(buildCoachPlan(issue, workoutMinutes, cuisine));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    const nextPlan = buildCoachPlan(issue, workoutMinutes, cuisine);
    setPlan(nextPlan);
    setChecked({});
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan: nextPlan, checked: {} }));
  }

  function toggleCheck(id: string) {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    if (plan) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan, checked: next }));
    }
  }

  const totalItems = plan ? plan.meals.length + plan.exercises.length : 0;
  const completedCount = plan
    ? [...plan.meals.map((m) => m.id), ...plan.exercises.map((ex) => ex.id)].filter((id) => checked[id]).length
    : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-emerald-700/40 bg-gradient-to-r from-[#07261E] via-[#064E3B] to-[#07261E] p-6 text-white shadow-md">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
          <Sparkles className="h-3.5 w-3.5" /> AI Diet &amp; Exercise Coach
        </span>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Tell AI Your Goal &amp; Get a Followable Diet + Exercise Plan
        </h1>
        <p className="mt-1 text-sm text-emerald-100/90">
          Share why you want to diet or your health concern, and follow your personalized daily food + workout checklist.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: User tells AI their issue/goal */}
        <form
          onSubmit={handleGenerate}
          className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-5"
        >
          <h2 className="text-base font-bold text-[#14532D]">1. Tell AI Your Problem / Goal</h2>

          <div className="flex flex-wrap gap-1.5">
            {ISSUE_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setIssue(chip)}
                className="rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-[11px] font-semibold text-[#14532D] hover:bg-emerald-100"
              >
                {chip}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Describe your goal or issue (English or Roman Urdu)
            </label>
            <textarea
              rows={3}
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              placeholder="e.g. I want to lose belly fat, I sit at a desk all day, and I prefer roti/daal..."
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 focus:border-[#16A34A] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">Exercise Time / Day</label>
              <select
                value={workoutMinutes}
                onChange={(e) => setWorkoutMinutes(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="15">15 min (Light)</option>
                <option value="30">30 min (Moderate)</option>
                <option value="45">45 min (Active)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600">Food Style</label>
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="all">Pakistani + International</option>
                <option value="pakistani">Pakistani Home-Cooked</option>
                <option value="international">International</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D]"
          >
            <Wand2 className="h-4 w-4" /> Create My Diet &amp; Exercise Plan
          </button>
        </form>

        {/* Right: Followable Diet + Exercise Plan */}
        {plan && (
          <div className="space-y-5 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-[#14532D]">Your Daily Action Plan</h2>
                <p className="text-xs text-slate-600">{plan.summary}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#14532D]">
                {completedCount} / {totalItems} Completed Today
              </span>
            </div>

            {plan.safetyNote && (
              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{plan.safetyNote}</span>
              </div>
            )}

            {/* Diet Checklist */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                <Utensils className="h-3.5 w-3.5 text-[#16A34A]" /> Diet Plan (Check off as you eat)
              </h3>
              <ul className="mt-2 space-y-2">
                {plan.meals.map((meal) => (
                  <li
                    key={meal.id}
                    onClick={() => toggleCheck(meal.id)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm transition hover:border-emerald-300"
                  >
                    <div className="flex items-center gap-3">
                      {checked[meal.id] ? (
                        <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-300" />
                      )}
                      <div>
                        <p className={`font-semibold ${checked[meal.id] ? "text-slate-400 line-through" : "text-slate-800"}`}>
                          {meal.slot}: {meal.name}
                        </p>
                        <p className="text-[11px] text-slate-500">~{meal.calories} kcal · {meal.protein}g protein</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Exercise Checklist */}
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#14532D]">
                <Dumbbell className="h-3.5 w-3.5 text-[#16A34A]" /> Exercise Routine (Check off as you finish)
              </h3>
              <ul className="mt-2 space-y-2">
                {plan.exercises.map((ex) => (
                  <li
                    key={ex.id}
                    onClick={() => toggleCheck(ex.id)}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm transition hover:border-emerald-300"
                  >
                    <div className="flex items-center gap-3">
                      {checked[ex.id] ? (
                        <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-300" />
                      )}
                      <div>
                        <p className={`font-semibold ${checked[ex.id] ? "text-slate-400 line-through" : "text-slate-800"}`}>
                          {ex.name}
                        </p>
                        <p className="text-[11px] text-slate-500">{ex.duration} · {ex.focus}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
