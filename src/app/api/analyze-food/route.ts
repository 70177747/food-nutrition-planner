import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const filename = typeof body?.filename === "string" ? body.filename.toLowerCase() : "meal";

    if (filename.includes("bowl") || filename.includes("rice")) {
      return NextResponse.json({
        name: "Quinoa & Roasted Veggie Bowl",
        calories: 450,
        protein: 19,
        carbs: 54,
        fats: 16,
        healthScore: "94 / 100",
        notes: "Complex carbohydrates and plant-based micronutrients.",
      });
    }

    return NextResponse.json({
      name: "Fresh Chicken & Avocado Salad",
      calories: 320,
      protein: 28,
      carbs: 18,
      fats: 15,
      healthScore: "96 / 100",
      notes: "High fiber, lean protein, and heart-healthy monounsaturated fats.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
