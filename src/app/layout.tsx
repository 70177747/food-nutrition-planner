import type { Metadata } from "next";
import Link from "next/link";
import { NutriLogo } from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriMate AI – Your Personal AI Nutrition Planner",
  description: "Plan, Track, Eat Healthy, Live Better. AI Meal Planner, Nutrition Tracker, Food Scanner & Smart Grocery List.",
};

const NAV_LINKS = [
  { href: "/", label: "Studio" },
  { href: "/planner", label: "Meal Planner" },
  { href: "/tracker", label: "Tracker" },
  { href: "/scanner", label: "Food Scanner" },
  { href: "/grocery", label: "Grocery List" },
  { href: "/recipes", label: "Recipes" },
  { href: "/assistant", label: "AI Assistant" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col text-slate-900">
        <header className="sticky top-0 z-30 border-b border-emerald-100 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
            <Link href="/" className="flex items-center gap-3">
              <NutriLogo className="h-10 w-10 shadow-sm" />
              <div className="leading-tight">
                <span className="text-lg font-bold tracking-tight text-[#14532D]">
                  NutriMate <span className="text-emerald-600">AI</span>
                </span>
                <p className="text-[11px] font-medium text-slate-500">Your Personal AI Nutrition Planner</p>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-600">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2.5 py-1.5 transition hover:bg-emerald-50 hover:text-[#14532D]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>

        <footer className="border-t border-emerald-100 bg-white py-5 text-center text-xs text-slate-500">
          NutriMate AI &copy; {new Date().getFullYear()} · Plan · Track · Eat Healthy · Live Better
        </footer>
      </body>
    </html>
  );
}
