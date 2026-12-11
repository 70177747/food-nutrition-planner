export type GoalType = "weight_loss" | "maintenance" | "muscle_gain" | "diabetes_friendly";
export type DietType = "balanced" | "high_protein" | "vegetarian" | "low_carb";

export interface MealItem {
  id: string;
  slot: "Breakfast" | "Lunch" | "Snack" | "Dinner";
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  diet: DietType[];
  prepMinutes: number;
  ingredients: string[];
}

export const MEAL_DATABASE: MealItem[] = [
  {
    id: "m1",
    slot: "Breakfast",
    name: "Greek Yogurt Parfait with Berries & Chia",
    calories: 340,
    protein: 24,
    carbs: 38,
    fats: 9,
    diet: ["balanced", "high_protein", "vegetarian"],
    prepMinutes: 5,
    ingredients: ["200g Greek yogurt", "1/2 cup blueberries", "1 tbsp chia seeds", "1 tbsp almonds"],
  },
  {
    id: "m2",
    slot: "Breakfast",
    name: "Spinach & Egg White Omelette with Avocado",
    calories: 320,
    protein: 28,
    carbs: 10,
    fats: 18,
    diet: ["balanced", "high_protein", "low_carb", "vegetarian"],
    prepMinutes: 10,
    ingredients: ["4 egg whites + 1 whole egg", "1 cup spinach", "1/4 avocado", "Olive oil spray"],
  },
  {
    id: "m3",
    slot: "Breakfast",
    name: "Oatmeal Bowl with Banana & Peanut Butter",
    calories: 410,
    protein: 15,
    carbs: 58,
    fats: 13,
    diet: ["balanced", "vegetarian"],
    prepMinutes: 8,
    ingredients: ["1/2 cup rolled oats", "1 cup almond milk", "1/2 banana", "1 tbsp peanut butter"],
  },
  {
    id: "m4",
    slot: "Lunch",
    name: "Grilled Chicken Quinoa Power Bowl",
    calories: 520,
    protein: 44,
    carbs: 46,
    fats: 16,
    diet: ["balanced", "high_protein"],
    prepMinutes: 20,
    ingredients: ["160g chicken breast", "3/4 cup cooked quinoa", "Cucumber & cherry tomatoes", "Lemon-olive dressing"],
  },
  {
    id: "m5",
    slot: "Lunch",
    name: "Chickpea & Roasted Veggie Salad with Feta",
    calories: 450,
    protein: 19,
    carbs: 52,
    fats: 17,
    diet: ["balanced", "vegetarian"],
    prepMinutes: 15,
    ingredients: ["1 cup chickpeas", "Mixed greens", "Bell peppers", "30g feta cheese"],
  },
  {
    id: "m6",
    slot: "Lunch",
    name: "Grilled Salmon & Cauliflower Rice Bowl",
    calories: 490,
    protein: 38,
    carbs: 14,
    fats: 30,
    diet: ["high_protein", "low_carb"],
    prepMinutes: 18,
    ingredients: ["150g salmon fillet", "1.5 cups cauliflower rice", "Steamed broccoli", "Garlic herb butter"],
  },
  {
    id: "m7",
    slot: "Snack",
    name: "Apple Slices with Almond Butter",
    calories: 210,
    protein: 6,
    carbs: 24,
    fats: 11,
    diet: ["balanced", "vegetarian"],
    prepMinutes: 3,
    ingredients: ["1 medium apple", "1.5 tbsp almond butter"],
  },
  {
    id: "m8",
    slot: "Snack",
    name: "Roasted Chickpeas & Cottage Cheese Cup",
    calories: 230,
    protein: 20,
    carbs: 18,
    fats: 7,
    diet: ["balanced", "high_protein", "vegetarian"],
    prepMinutes: 2,
    ingredients: ["150g low-fat cottage cheese", "1/4 cup roasted chickpeas", "Pinch of black pepper"],
  },
  {
    id: "m9",
    slot: "Snack",
    name: "Mixed Walnuts & Cucumber Sticks",
    calories: 190,
    protein: 6,
    carbs: 6,
    fats: 16,
    diet: ["low_carb", "vegetarian", "balanced"],
    prepMinutes: 2,
    ingredients: ["25g raw walnuts", "1 sliced cucumber", "Sea salt"],
  },
  {
    id: "m10",
    slot: "Dinner",
    name: "Herb-Baked Salmon with Sweet Potato & Greens",
    calories: 560,
    protein: 40,
    carbs: 42,
    fats: 24,
    diet: ["balanced", "high_protein"],
    prepMinutes: 25,
    ingredients: ["160g salmon", "150g roasted sweet potato", "Asparagus spears", "Lemon & dill"],
  },
  {
    id: "m11",
    slot: "Dinner",
    name: "Lentil Dal with Brown Rice & Steamed Spinach",
    calories: 480,
    protein: 22,
    carbs: 72,
    fats: 10,
    diet: ["balanced", "vegetarian"],
    prepMinutes: 25,
    ingredients: ["1 cup cooked red lentils", "3/4 cup brown rice", "1 cup spinach", "Turmeric & cumin"],
  },
  {
    id: "m12",
    slot: "Dinner",
    name: "Zucchini Noodles with Turkey Meatballs",
    calories: 440,
    protein: 42,
    carbs: 16,
    fats: 22,
    diet: ["high_protein", "low_carb"],
    prepMinutes: 20,
    ingredients: ["160g lean turkey meatballs", "2 cups spiralized zucchini", "Sugar-free marinara"],
  },
];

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
  if (goal === "weight_loss") tdee = Math.max(1200, tdee - 450);
  if (goal === "muscle_gain") tdee = tdee + 350;
  if (goal === "diabetes_friendly") tdee = Math.max(1400, tdee - 150);

  const proteinG = Math.round((tdee * (goal === "muscle_gain" ? 0.3 : 0.25)) / 4);
  const fatsG = Math.round((tdee * 0.28) / 9);
  const carbsG = Math.max(50, Math.round((tdee - proteinG * 4 - fatsG * 9) / 4));

  return { calories: tdee, protein: proteinG, carbs: carbsG, fats: fatsG };
}

export function generateDailyMealPlan(diet: DietType): MealItem[] {
  const slots: Array<MealItem["slot"]> = ["Breakfast", "Lunch", "Snack", "Dinner"];
  return slots.map((slot) => {
    const matches = MEAL_DATABASE.filter((m) => m.slot === slot && m.diet.includes(diet));
    return matches[0] || MEAL_DATABASE.find((m) => m.slot === slot)!;
  });
}

export function askNutritionist(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("weight loss") || q.includes("lose weight") || q.includes("fat")) {
    return "Focus on a moderate 400–500 kcal daily deficit with high protein (25–30% of calories) and high-fiber vegetables to stay full longer.";
  }
  if (q.includes("protein") || q.includes("muscle")) {
    return "Aim for 1.6–2.0g of protein per kg of body weight spread across 3–4 meals—such as Greek yogurt, eggs, grilled chicken, salmon, lentils, or cottage cheese.";
  }
  if (q.includes("diabetes") || q.includes("sugar") || q.includes("carb")) {
    return "Pair complex, low-glycemic carbs (quinoa, lentils, oats, non-starchy veggies) with lean protein and healthy fats to keep blood sugar steady.";
  }
  if (q.includes("snack")) {
    return "Smart snacks under 250 kcal: apple slices with almond butter, roasted chickpeas, Greek yogurt with berries, or cucumber with walnuts.";
  }
  return "A balanced plate is 1/2 non-starchy vegetables, 1/4 lean protein, and 1/4 whole grains with a thumb-sized portion of healthy fats. Use the Meal Planner to customize your daily targets!";
}
