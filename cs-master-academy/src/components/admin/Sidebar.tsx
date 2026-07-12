"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, Users, Megaphone, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { profile, logout } = useAuth();
  const router = useRouter();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-navy-950 text-ivory-50">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="w-9 h-9 rounded-full seal-ring flex items-center justify-center bg-navy-900 text-gold-300 font-display text-sm">
          CS
        </div>
        <div>
          <p className="font-display text-sm font-semibold leading-tight">CS Master</p>
          <p className="text-[11px] uppercase tracking-wide text-gold-300/80">Admin</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-gold-500 text-navy-950 font-medium"
                  : "text-ivory-50/70 hover:bg-white/5 hover:text-ivory-50"
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-4">
        <p className="truncate text-xs text-ivory-50/50">{profile?.email}</p>
        <button
          onClick={async () => {
            await logout();
            router.push("/admin/login");
          }}
          className="mt-2 flex items-center gap-2 text-sm text-ivory-50/70 hover:text-gold-300"
        >
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </aside>
  );
}
