import { NextResponse } from "next/server";
import { askNutritionist } from "@/lib/nutrition";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message : "";
    const reply = askNutritionist(message);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
