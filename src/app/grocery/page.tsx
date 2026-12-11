"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, Plus, Trash2, CheckSquare, Square } from "lucide-react";

interface GroceryItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

const STORAGE_KEY = "nutriplan_grocery_v1";

const DEFAULT_GROCERIES: GroceryItem[] = [
  { id: "g1", name: "Tomatoes", category: "Produce", checked: false },
  { id: "g2", name: "Fresh Spinach", category: "Produce", checked: true },
  { id: "g3", name: "Chicken Breast", category: "Protein", checked: false },
  { id: "g4", name: "Brown Rice", category: "Grains", checked: true },
  { id: "g5", name: "Greek Yogurt", category: "Dairy", checked: false },
  { id: "g6", name: "Avocado & Berries", category: "Produce", checked: false },
];

export default function GroceryPage() {
  const [items, setItems] = useState<GroceryItem[]>(DEFAULT_GROCERIES);
  const [newItem, setNewItem] = useState("");
  const [category, setCategory] = useState("Produce");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  function persist(next: GroceryItem[]) {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    if (!newItem.trim()) return;
    persist([
      { id: crypto.randomUUID(), name: newItem.trim(), category, checked: false },
      ...items,
    ]);
    setNewItem("");
  }

  function toggleItem(id: string) {
    persist(items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)));
  }

  const remainingCount = items.filter((i) => !i.checked).length;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#14532D]">
              <ShoppingCart className="h-6 w-6 text-[#16A34A]" /> Smart Grocery List
            </h1>
            <p className="text-sm text-slate-600">
              Organized healthy shopping list — {remainingCount} items remaining.
            </p>
          </div>
          <button
            onClick={() => persist(items.filter((i) => !i.checked))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Clear Checked
          </button>
        </div>

        <form onSubmit={addItem} className="mt-5 flex flex-wrap gap-2">
          <input
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add grocery item (e.g. Quinoa, Almonds)..."
            className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#16A34A] focus:outline-none"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700"
          >
            <option value="Produce">Produce</option>
            <option value="Protein">Protein</option>
            <option value="Grains">Grains</option>
            <option value="Dairy">Dairy</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
        <ul className="divide-y divide-slate-100">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between py-3">
              <button
                onClick={() => toggleItem(item.id)}
                className="flex items-center gap-3 text-left"
              >
                {item.checked ? (
                  <CheckSquare className="h-5 w-5 text-[#16A34A]" />
                ) : (
                  <Square className="h-5 w-5 text-slate-300" />
                )}
                <span
                  className={`text-sm font-medium ${
                    item.checked ? "text-slate-400 line-through" : "text-slate-800"
                  }`}
                >
                  {item.name}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#14532D]">
                  {item.category}
                </span>
              </button>
              <button
                onClick={() => persist(items.filter((i) => i.id !== item.id))}
                className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
