export type GoalType = "weight_loss" | "maintenance" | "muscle_gain" | "general_wellness";
export type DietType = "balanced" | "high_protein" | "vegetarian" | "low_carb" | "halal";
export type CuisineType = "all" | "pakistani" | "international";
export type BudgetType = "budget" | "moderate" | "flexible";

export interface UserProfile {
  name: string;
  age: number;
  heightCm: number;
  weightKg?: number;
  activity: number;
  goal: GoalType;
  diet: DietType;
  cuisine: CuisineType;
  budget: BudgetType;
  allergies: string[];
  dislikes: string[];
  consentGiven: boolean;
}

export const DEFAULT_PROFILE: UserProfile = {
  name: "Guest User",
  age: 26,
  heightCm: 165,
  weightKg: 64,
  activity: 1.55,
  goal: "general_wellness",
  diet: "balanced",
  cuisine: "all",
  budget: "moderate",
  allergies: [],
  dislikes: [],
  consentGiven: false,
};

export interface MealItem {
  id: string;
  slot: "Breakfast" | "Lunch" | "Snack" | "Dinner";
  name: string;
  cuisine: "pakistani" | "international";
  budget: BudgetType;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fibre: number;
  diet: DietType[];
  allergens: string[];
  prepMinutes: number;
  ingredients: string[];
  portionNote: string;
}

export const MEAL_DATABASE: MealItem[] = [
  {
    id: "pk-1",
    slot: "Breakfast",
    name: "Whole Wheat Roti with Omelette & Plain Yogurt",
    cuisine: "pakistani",
    budget: "budget",
    calories: 360,
    protein: 18,
    carbs: 42,
    fats: 12,
    fibre: 6,
    diet: ["balanced", "halal", "high_protein"],
    allergens: ["eggs", "dairy", "gluten"],
    prepMinutes: 15,
    ingredients: ["1 whole wheat chapati (60g)", "2 eggs", "1/2 cup plain dahi (yogurt)", "1 tsp oil", "Onion & tomato"],
    portionNote: "1 medium chapati + 2-egg omelette + 120g dahi (estimated)",
  },
  {
    id: "pk-2",
    slot: "Lunch",
    name: "Masoor Daal, 1 Chapati & Kachumber Salad",
    cuisine: "pakistani",
    budget: "budget",
    calories: 440,
    protein: 20,
    carbs: 66,
    fats: 9,
    fibre: 12,
    diet: ["balanced", "vegetarian", "halal"],
    allergens: ["gluten"],
    prepMinutes: 25,
    ingredients: ["1 cup cooked masoor daal", "1 whole wheat chapati", "Cucumber, tomato & onion salad", "1 tsp olive/canola oil"],
    portionNote: "1 bowl daal (240g) + 1 chapati + fresh salad (estimated)",
  },
  {
    id: "pk-3",
    slot: "Lunch",
    name: "Chana Masala with Steamed Basmati Rice",
    cuisine: "pakistani",
    budget: "budget",
    calories: 470,
    protein: 17,
    carbs: 74,
    fats: 10,
    fibre: 11,
    diet: ["balanced", "vegetarian", "halal"],
    allergens: [],
    prepMinutes: 25,
    ingredients: ["1 cup boiled chickpeas (chana)", "3/4 cup cooked basmati rice", "Tomato-onion gravy", "Cumin & coriander"],
    portionNote: "1 bowl chana + 150g cooked rice (estimated)",
  },
  {
    id: "pk-4",
    slot: "Dinner",
    name: "Home-Style Chicken Biryani (Light Oil) & Raita",
    cuisine: "pakistani",
    budget: "moderate",
    calories: 520,
    protein: 32,
    carbs: 58,
    fats: 16,
    fibre: 4,
    diet: ["balanced", "halal", "high_protein"],
    allergens: ["dairy"],
    prepMinutes: 40,
    ingredients: ["140g bone-in/boneless chicken", "1 cup basmati rice", "1/2 cup cucumber raita", "Whole spices & mint"],
    portionNote: "1 standard plate (300g) + 100g raita (estimated)",
  },
  {
    id: "pk-5",
    slot: "Dinner",
    name: "Aloo Gobi Sabzi with Whole Wheat Roti",
    cuisine: "pakistani",
    budget: "budget",
    calories: 380,
    protein: 10,
    carbs: 60,
    fats: 10,
    fibre: 9,
    diet: ["balanced", "vegetarian", "halal"],
    allergens: ["gluten"],
    prepMinutes: 25,
    ingredients: ["1.5 cups cauliflower & potato sabzi", "1 whole wheat roti", "Turmeric, ginger & garlic"],
    portionNote: "1 bowl sabzi + 1 medium roti (estimated)",
  },
  {
    id: "pk-6",
    slot: "Snack",
    name: "Roasted Chana & Fresh Guava / Apple",
    cuisine: "pakistani",
    budget: "budget",
    calories: 190,
    protein: 8,
    carbs: 32,
    fats: 3,
    fibre: 7,
    diet: ["balanced", "vegetarian", "halal"],
    allergens: [],
    prepMinutes: 2,
    ingredients: ["30g roasted kala chana", "1 medium apple or guava"],
    portionNote: "1 handful roasted chana + 1 fruit (estimated)",
  },
  {
    id: "m1",
    slot: "Breakfast",
    name: "Greek Yogurt Parfait with Berries & Chia",
    cuisine: "international",
    budget: "moderate",
    calories: 340,
    protein: 24,
    carbs: 38,
    fats: 9,
    fibre: 7,
    diet: ["balanced", "high_protein", "vegetarian", "halal"],
    allergens: ["dairy", "tree_nuts"],
    prepMinutes: 5,
    ingredients: ["200g Greek yogurt", "1/2 cup blueberries", "1 tbsp chia seeds", "1 tbsp almonds"],
    portionNote: "1 bowl (280g) (estimated)",
  },
  {
    id: "m2",
    slot: "Breakfast",
    name: "Spinach & Egg Omelette with Avocado",
    cuisine: "international",
    budget: "moderate",
    calories: 320,
    protein: 26,
    carbs: 10,
    fats: 19,
    fibre: 5,
    diet: ["balanced", "high_protein", "low_carb", "vegetarian", "halal"],
    allergens: ["eggs"],
    prepMinutes: 10,
    ingredients: ["2 whole eggs + 2 whites", "1 cup spinach", "1/4 avocado"],
    portionNote: "1 omelette + 1/4 avocado (estimated)",
  },
  {
    id: "m4",
    slot: "Lunch",
    name: "Grilled Chicken Quinoa Power Bowl",
    cuisine: "international",
    budget: "moderate",
    calories: 520,
    protein: 44,
    carbs: 46,
    fats: 16,
    fibre: 8,
    diet: ["balanced", "high_protein", "halal"],
    allergens: [],
    prepMinutes: 20,
    ingredients: ["160g chicken breast", "3/4 cup cooked quinoa", "Cucumber & cherry tomatoes", "Lemon-olive dressing"],
    portionNote: "1 large bowl (380g) (estimated)",
  },
  {
    id: "m6",
    slot: "Dinner",
    name: "Herb-Baked Salmon with Sweet Potato & Greens",
    cuisine: "international",
    budget: "flexible",
    calories: 540,
    protein: 38,
    carbs: 40,
    fats: 23,
    fibre: 6,
    diet: ["balanced", "high_protein", "halal"],
    allergens: ["fish"],
    prepMinutes: 25,
    ingredients: ["160g salmon fillet", "150g roasted sweet potato", "Steamed green beans", "Lemon & dill"],
    portionNote: "1 fillet + 150g sweet potato (estimated)",
  },
];

export function filterSafeMeals(meals: MealItem[], profile: Partial<UserProfile>): MealItem[] {
  const allergies = (profile.allergies || []).map((a) => a.toLowerCase());
  const dislikes = (profile.dislikes || []).map((d) => d.toLowerCase());

  return meals.filter((meal) => {
    const hasAllergen = meal.allergens.some((al) => allergies.includes(al.toLowerCase()));
    if (hasAllergen) return false;

    const hasDislike = dislikes.some(
      (dis) =>
        dis &&
        (meal.name.toLowerCase().includes(dis) ||
          meal.ingredients.some((ing) => ing.toLowerCase().includes(dis)))
    );
    if (hasDislike) return false;

    if (profile.cuisine && profile.cuisine !== "all" && meal.cuisine !== profile.cuisine) {
      return false;
    }
    return true;
  });
}

export function calculateDailyTargets(params: {
  age: number;
  gender: "male" | "female";
  weightKg: number;
  heightCm: number;
  activity: number;
  goal: GoalType;
}) {
  const { age, gender, weightKg, heightCm, activity, goal } = params;
  const bmr =
    gender === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  let tdee = Math.round(bmr * activity);
  if (goal === "weight_loss") tdee = Math.max(1300, tdee - 400);
  if (goal === "muscle_gain") tdee = tdee + 300;

  const proteinG = Math.round((tdee * (goal === "muscle_gain" ? 0.28 : 0.24)) / 4);
  const fatsG = Math.round((tdee * 0.28) / 9);
  const carbsG = Math.max(60, Math.round((tdee - proteinG * 4 - fatsG * 9) / 4));
  const fibreG = 28;

  return { calories: tdee, protein: proteinG, carbs: carbsG, fats: fatsG, fibre: fibreG };
}

export function generateDailyMealPlan(diet: DietType, profile?: Partial<UserProfile>): MealItem[] {
  const safePool = filterSafeMeals(MEAL_DATABASE, profile || {});
  const pool = safePool.length > 0 ? safePool : MEAL_DATABASE;
  const slots: Array<MealItem["slot"]> = ["Breakfast", "Lunch", "Snack", "Dinner"];
  return slots.map((slot) => {
    const matches = pool.filter((m) => m.slot === slot && m.diet.includes(diet));
    return matches[0] || pool.find((m) => m.slot === slot) || MEAL_DATABASE.find((m) => m.slot === slot)!;
  });
}

export function askNutritionist(question: string, profile?: Partial<UserProfile>): string {
  const q = question.toLowerCase();
  const allergyNote =
    profile?.allergies && profile.allergies.length > 0
      ? ` (Respecting your saved allergies: ${profile.allergies.join(", ")}.)`
      : "";

  if (q.includes("pregnan") || q.includes("diabet") || q.includes("disease") || q.includes("eating disorder") || q.includes("medication")) {
    return "For pregnancy, chronic conditions, medication-related diets, or medical concerns, please consult a registered dietitian or healthcare professional for personalized medical guidance. I can help with general balanced meal organization.";
  }
  if (q.includes("pakistani") || q.includes("roti") || q.includes("daal") || q.includes("biryani") || q.includes("desi")) {
    return `You can build balanced Pakistani meals by pairing 1 whole wheat chapati with 1 bowl of masoor/chana daal and kachumber salad, or light-oil chicken biryani with cucumber raita. Values are estimates and depend on home preparation.${allergyNote}`;
  }
  if (q.includes("weight loss") || q.includes("lose weight")) {
    return `Sustainable weight management works best with a gentle 300–400 kcal deficit, high-fibre foods (daal, vegetables, oats), and adequate protein—never extreme restriction.${allergyNote}`;
  }
  if (q.includes("protein")) {
    return `Good protein sources in our database include eggs, chicken breast, salmon, masoor daal, chickpeas (chana), and Greek yogurt.${allergyNote}`;
  }
  if (q.includes("snack")) {
    return `Balanced snack options from our database: roasted kala chana with an apple/guava (~190 kcal) or Greek yogurt with berries.${allergyNote}`;
  }
  return `A practical approach is combining whole grains (chapati, brown rice, quinoa), lean or plant protein (daal, chana, chicken, eggs), and fresh vegetables. All calorie values shown are estimates.${allergyNote}`;
}
