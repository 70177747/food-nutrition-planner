"use client";

import { useState } from "react";
import { Clock, Utensils } from "lucide-react";
import { DietType, MEAL_DATABASE } from "@/lib/nutrition";

export default function RecipesPage() {
  const [filterDiet, setFilterDiet] = useState<DietType | "all">("all");

  const recipes =
    filterDiet === "all"
      ? MEAL_DATABASE
      : MEAL_DATABASE.filter((m) => m.diet.includes(filterDiet));

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#064E3B]">Healthy Recipes Library</h1>
        <p className="text-sm text-slate-600">
          Nutrient-dense recipes with exact calories, macros, and prep times.
        </p>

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
          <div key={recipe.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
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
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold">
              <span className="text-[#064E3B]">{recipe.calories} kcal</span>
              <span className="text-slate-500">
                {recipe.protein}g P · {recipe.carbs}g C · {recipe.fats}g F
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
