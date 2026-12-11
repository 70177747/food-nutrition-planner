import type { Metadata } from "next";
import Link from "next/link";
import { NutriLogo } from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriMate AI – Your Personal AI Nutrition Planner",
  description: "Plan, Track, Eat Healthy, Live Better. Supports Pakistani and International meals.",
};

const NAV_LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/planner", label: "Meal Planner" },
  { href: "/tracker", label: "Tracker" },
  { href: "/scanner", label: "Scanner" },
  { href: "/recipes", label: "Recipes" },
  { href: "/grocery", label: "Grocery" },
  { href: "/assistant", label: "AI Assistant" },
  { href: "/progress", label: "Progress" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col text-slate-900">
        <header className="sticky top-0 z-30 border-b border-emerald-100 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <NutriLogo className="h-9 w-9 shadow-sm" />
              <div className="leading-tight">
                <span className="text-base font-bold tracking-tight text-[#14532D]">
                  NutriMate <span className="text-emerald-600">AI</span>
                </span>
                <p className="text-[10px] font-medium text-slate-500">Your Personal AI Nutrition Planner</p>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-1 text-xs font-medium text-slate-600">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2.5 py-1.5 transition hover:bg-emerald-50 hover:text-[#14532D]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="ml-1 rounded-lg bg-[#16A34A] px-3 py-1.5 font-semibold text-white transition hover:bg-[#15803D]"
              >
                Sign In
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6">{children}</main>

        <footer className="border-t border-emerald-100 bg-white py-5 text-center text-xs text-slate-500">
          <p>NutriMate AI &copy; {new Date().getFullYear()} · Plan · Track · Eat Healthy · Live Better</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Safety Note: Nutrition and calorie figures are estimates for informational purposes only, not medical advice.
          </p>
        </footer>
      </body>
    </html>
  );
}
