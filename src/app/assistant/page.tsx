"use client";

import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { askNutritionist } from "@/lib/nutrition";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "Best breakfast for weight loss?",
  "How much protein do I need?",
  "Diabetes-friendly carb choices",
  "Healthy snacks under 250 kcal",
];

export default function NutritionistAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm NutriPlan AI, your personal nutritionist. Ask me about weight loss, high-protein meals, balanced macros, or healthy snacks.",
    },
  ]);
  const [input, setInput] = useState("");

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const reply = askNutritionist(text);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text.trim() },
      { role: "assistant", content: reply },
    ]);
    setInput("");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#064E3B]" />
          <h1 className="text-2xl font-bold text-[#064E3B]">AI Nutritionist Assistant</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Evidence-based guidance for meal timing, macros, and healthy food swaps.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-[#064E3B] hover:bg-emerald-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[360px] space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              msg.role === "user"
                ? "ml-auto bg-[#064E3B] text-white"
                : "border border-slate-200 bg-slate-50 text-slate-800"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about calories, protein, or healthy meal ideas..."
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#064E3B] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
        >
          <Send className="h-4 w-4" /> Send
        </button>
      </form>
    </div>
  );
}
