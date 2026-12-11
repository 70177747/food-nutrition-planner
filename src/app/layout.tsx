import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "NutriMate AI – Your Personal AI Nutrition Planner",
  description: "Plan, Track, Eat Healthy, Live Better. Supports Pakistani and International meals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col text-slate-900">
        <AppHeader />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6">{children}</main>

        <footer className="app-footer border-t py-5 text-center text-xs">
          <p>NutriMate AI &copy; {new Date().getFullYear()} · Plan · Track · Eat Healthy · Live Better</p>
          <p className="mt-1 text-[11px] opacity-75">
            Safety Note: Nutrition and calorie figures are estimates for informational purposes only, not medical advice.
          </p>
        </footer>
      </body>
    </html>
  );
}
