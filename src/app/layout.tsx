import type { Metadata } from "next";
import Link from "next/link";
import { NutriLogo } from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriPlan AI – Food & Nutritionist Planner",
  description: "Personalized meal planning, calorie & macro tracking, healthy recipes, and AI nutritionist.",
};

const NAV_LINKS = [
  { href: "/", label: "Meal Studio" },
  { href: "/planner", label: "Weekly Planner" },
  { href: "/tracker", label: "Calorie Tracker" },
  { href: "/recipes", label: "Recipes" },
  { href: "/assistant", label: "AI Nutritionist" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
            <Link href="/" className="flex items-center gap-3">
              <NutriLogo className="h-9 w-9 shadow-sm" />
              <div className="leading-tight">
                <span className="text-lg font-bold tracking-tight text-[#064E3B]">
                  NutriPlan <span className="text-emerald-600">AI</span>
                </span>
                <p className="text-[11px] font-medium text-slate-500">Food &amp; Nutritionist Planner</p>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-600">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2 transition hover:bg-emerald-50 hover:text-[#064E3B]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>

        <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          NutriPlan AI &copy; {new Date().getFullYear()} · Food &amp; Nutritionist Planner
        </footer>
      </body>
    </html>
  );
}
