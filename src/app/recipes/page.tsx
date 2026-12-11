"use client";

import { useState } from "react";
import { Clock, Utensils, Search, PlusCircle, Check } from "lucide-react";
import { DietType, MEAL_DATABASE, MealItem } from "@/lib/nutrition";

export default function RecipesPage() {
  const [filterDiet, setFilterDiet] = useState<DietType | "all">("all");
  const [query, setQuery] = useState("");
  const [loggedIds, setLoggedIds] = useState<Record<string, boolean>>({});

  const recipes = MEAL_DATABASE.filter((m) => {
    const matchesDiet = filterDiet === "all" || m.diet.includes(filterDiet);
    const matchesQuery =
      !query.trim() ||
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.ingredients.some((ing) => ing.toLowerCase().includes(query.toLowerCase()));
    return matchesDiet && matchesQuery;
  });

  function logRecipe(recipe: MealItem) {
    try {
      const key = "nutriplan_tracker_v1";
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : { entries: [], water: 4 };
      const nextEntries = [
        {
          id: crypto.randomUUID(),
          name: recipe.name,
          calories: recipe.calories,
          protein: recipe.protein,
          carbs: recipe.carbs,
          fats: recipe.fats,
        },
        ...(Array.isArray(parsed.entries) ? parsed.entries : []),
      ];
      localStorage.setItem(key, JSON.stringify({ entries: nextEntries, water: parsed.water ?? 4 }));
      setLoggedIds((prev) => ({ ...prev, [recipe.id]: true }));
      setTimeout(() => {
        setLoggedIds((prev) => ({ ...prev, [recipe.id]: false }));
      }, 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#064E3B]">Healthy Recipes Library</h1>
            <p className="text-sm text-slate-600">
              Search nutrient-dense recipes and log any meal directly to your daily tracker.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes or ingredients..."
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-[#064E3B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: "all", label: "All" },
            { id: "balanced", label: "Balanced" },
            { id: "high_protein", label: "High-Protein" },
            { id: "vegetarian", label: "Vegetarian" },
            { id: "low_carb", label: "Low-Carb" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterDiet(tab.id as DietType | "all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filterDiet === tab.id
                  ? "bg-[#064E3B] text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-emerald-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-[#064E3B]">
                  <Utensils className="h-3 w-3" /> {recipe.slot}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {recipe.prepMinutes}m
                </span>
              </div>
              <h2 className="mt-3 text-base font-bold text-slate-900">{recipe.name}</h2>
              <p className="mt-2 text-xs text-slate-600">{recipe.ingredients.join(" · ")}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold">
              <div>
                <span className="text-[#064E3B]">{recipe.calories} kcal</span>
                <span className="ml-2 text-slate-400">
                  {recipe.protein}g P · {recipe.carbs}g C
                </span>
              </div>
              <button
                onClick={() => logRecipe(recipe)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#064E3B] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-900"
              >
                {loggedIds[recipe.id] ? (
                  <>
                    <Check className="h-3 w-3" /> Logged
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-3 w-3" /> Log
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
