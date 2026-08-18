"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  BookOpen,
  Settings2,
  ShoppingBag,
  ScanSearch,
  ShieldCheck,
  Moon,
  Sun,
  LogOut,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "الرئيسية ولوحة القيادة", icon: LayoutDashboard },
  { href: "/subjects", label: "فهرس المواد", icon: BookOpen },
  { href: "/systems", label: "أنظمة وأساليب التعلم", icon: Settings2 },
  { href: "/store", label: "المتجر وسوق النقاط", icon: ShoppingBag },
  { href: "/solver", label: "محلل الصور والمسائل", icon: ScanSearch },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const isAdmin = (session?.user as any)?.isAdmin;
  const points = (session?.user as any)?.points;

  return (
    <>
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-40">
        <div className="flex items-center gap-2 font-extrabold text-lg">
          <Sparkles className="text-blue-600" size={22} />
          <span>باك بوت VIP</span>
        </div>
        <button onClick={() => setOpen(!open)} className="p-2">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <aside
        className={`${
          open ? "flex" : "hidden"
        } md:flex flex-col w-full md:w-72 shrink-0 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 md:h-screen md:sticky md:top-0 p-5 z-30`}
      >
        <div className="hidden md:flex items-center gap-2 font-extrabold text-xl mb-8 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center text-white">
            <Sparkles size={20} />
          </div>
          <div>
            <div>باك بوت VIP</div>
            <div className="text-xs font-normal text-slate-400">Bacc-Bot Platform</div>
          </div>
        </div>

        {typeof points === "number" && (
          <div className="mb-4 mx-1 rounded-xl bg-gradient-to-l from-amber-400 to-orange-400 text-white px-4 py-3 flex items-center justify-between shadow-sm">
            <span className="text-sm font-bold">نقاطك</span>
            <span className="text-lg font-extrabold">⭐ {points}</span>
          </div>
        )}

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                  active
                    ? "bg-gradient-to-l from-blue-600 to-emerald-500 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                pathname?.startsWith("/admin")
                  ? "bg-gradient-to-l from-violet-600 to-purple-500 text-white shadow-sm"
                  : "text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-500/10"
              }`}
            >
              <ShieldCheck size={18} />
              لوحة الإدمن
            </Link>
          )}
        </nav>

        <div className="space-y-1 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={toggleDark}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
            {dark ? "الوضع النهاري" : "الوضع الليلي"}
          </button>
          {session && (
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
            >
              <LogOut size={18} />
              تسجيل الخروج
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
