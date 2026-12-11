"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Dumbbell,
  Calendar,
  Flame,
  Camera,
  Utensils,
  ShoppingCart,
  MessageSquare,
  TrendingUp,
  UserCheck,
  Settings,
} from "lucide-react";
import { NutriLogo } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/coach", label: "AI Coach & Exercise", icon: Dumbbell },
  { href: "/planner", label: "Meal Planner", icon: Calendar },
  { href: "/tracker", label: "Tracker", icon: Flame },
  { href: "/scanner", label: "Scanner", icon: Camera },
  { href: "/recipes", label: "Recipes", icon: Utensils },
  { href: "/grocery", label: "Grocery", icon: ShoppingCart },
  { href: "/assistant", label: "AI Assistant", icon: MessageSquare },
  { href: "/progress", label: "Progress", icon: TrendingUp },
  { href: "/profile", label: "Profile", icon: UserCheck },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="app-header sticky top-0 z-30 border-b backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-lime-500/30 bg-lime-500/10 transition hover:bg-lime-500/20"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="flex items-center gap-2.5">
              <NutriLogo className="h-10 w-10 shadow-md" />
              <div className="leading-tight">
                <span className="text-base font-bold tracking-tight">
                  NutriMate <span className="text-lime-500">AI</span>
                </span>
                <p className="text-[10px] font-medium opacity-75">Your Personal AI Nutrition Planner</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="rounded-lg bg-lime-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-lime-500"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Left Slide-Out Navigation Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />

          {/* Drawer Panel */}
          <aside className="app-header relative z-10 flex h-full w-72 flex-col border-r shadow-2xl">
            <div className="flex items-center justify-between border-b border-lime-500/20 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <NutriLogo className="h-9 w-9" />
                <span className="text-base font-bold">
                  NutriMate <span className="text-lime-500">AI</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 opacity-80 transition hover:bg-lime-500/15 hover:opacity-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-lime-600 text-white shadow-sm"
                        : "opacity-85 hover:bg-lime-500/15 hover:opacity-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-lime-500/20 p-4 text-[11px] opacity-75">
              Plan · Track · Eat Healthy · Live Better
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
