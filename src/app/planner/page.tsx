"use client";

import { useEffect, useState } from "react";
import { Calendar } from "lucide-react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const STORAGE_KEY = "nutriplan_weekly_v1";

interface DayPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
}

const DEFAULT_WEEK: Record<string, DayPlan> = {
  Monday: { breakfast: "Greek Yogurt Parfait", lunch: "Chicken Quinoa Bowl", dinner: "Herb Salmon & Sweet Potato" },
  Tuesday: { breakfast: "Spinach Egg Omelette", lunch: "Chickpea Feta Salad", dinner: "Lentil Dal & Brown Rice" },
  Wednesday: { breakfast: "Oatmeal & Peanut Butter", lunch: "Grilled Salmon Bowl", dinner: "Turkey Meatballs & Zucchini" },
  Thursday: { breakfast: "Greek Yogurt Parfait", lunch: "Chicken Quinoa Bowl", dinner: "Lentil Dal & Brown Rice" },
  Friday: { breakfast: "Spinach Egg Omelette", lunch: "Chickpea Feta Salad", dinner: "Herb Salmon & Sweet Potato" },
  Saturday: { breakfast: "Oatmeal & Peanut Butter", lunch: "Grilled Salmon Bowl", dinner: "Turkey Meatballs & Zucchini" },
  Sunday: { breakfast: "Greek Yogurt Parfait", lunch: "Chicken Quinoa Bowl", dinner: "Lentil Dal & Brown Rice" },
};

export default function WeeklyPlannerPage() {
  const [week, setWeek] = useState<Record<string, DayPlan>>(DEFAULT_WEEK);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setWeek(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  function updateSlot(day: string, slot: keyof DayPlan, value: string) {
    const next = {
      ...week,
      [day]: { ...(week[day] || { breakfast: "", lunch: "", dinner: "" }), [slot]: value },
    };
    setWeek(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#064E3B]" />
          <h1 className="text-2xl font-bold text-[#064E3B]">Weekly Meal Planner</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Organize Breakfast, Lunch, and Dinner for all 7 days. Changes save automatically.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DAYS.map((day) => {
          const plan = week[day] || { breakfast: "", lunch: "", dinner: "" };
          return (
            <div key={day} className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-bold text-[#064E3B]">{day}</h2>
              {(["breakfast", "lunch", "dinner"] as Array<keyof DayPlan>).map((slot) => (
                <div key={slot}>
                  <label className="block text-[11px] font-semibold uppercase text-slate-400">
                    {slot}
                  </label>
                  <input
                    value={plan[slot]}
                    onChange={(e) => updateSlot(day, slot, e.target.value)}
                    className="mt-0.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                  />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
