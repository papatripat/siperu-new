"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarPlus,
  Building2,
  User,
  Bell,
  LogOut,
  ChevronLeft,
} from "lucide-react";

const sidebarLinks = [
  {
    href: "/dashboard/mahasiswa",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  { href: "/booking/form", label: "Pinjam Ruang", icon: CalendarPlus },
  { href: "/rooms", label: "Ruangan", icon: Building2 },
];

const adminSidebarLinks = [
  { href: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/rooms", label: "Ruangan", icon: Building2 },
];

export default function DashboardLayout({
  children,
  isAdmin = false,
  user = {},
}) {
  const pathname = usePathname();
  const links = isAdmin ? adminSidebarLinks : sidebarLinks;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-64 bg-navy-950 text-white">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-navy-800">
          <div className="relative w-9 h-9">
            <Image
              src="/logo.webp"
              alt="Logo UPN"
              fill
              className="object-contain"
              sizes="36px"
            />
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">SiPeRu</p>
            <p className="text-[10px] text-navy-400 leading-tight">
              {isAdmin ? "Panel Admin" : "Panel Mahasiswa"}
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-navy-800 text-yellow-400"
                      : "text-navy-300 hover:bg-navy-900 hover:text-white"
                  }
                `}
              >
                <link.icon className="w-4.5 h-4.5 shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="px-3 py-4 border-t border-navy-800">
          <Link href="/dashboard/mahasiswa/profile" className="flex items-center gap-3 px-3 py-2 hover:bg-navy-900 rounded-lg transition-colors group">
            <div className="w-8 h-8 rounded-full bg-navy-700 flex items-center justify-center text-xs font-bold text-yellow-400 group-hover:bg-navy-600 transition-colors">
              {user.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate group-hover:text-white transition-colors">
                {user.name || "User"}
              </p>
              <p className="text-[11px] text-navy-400 truncate">
                {user.npm || user.nip || ""}
              </p>
            </div>
          </Link>
          <Link
            href="/"
            onClick={() => localStorage.removeItem("isLoggedIn")}
            className="flex items-center gap-3 px-3 py-2 mt-1 rounded-lg text-sm
              text-navy-400 hover:bg-navy-900 hover:text-white transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top bar - mobile/tablet */}
        <header className="lg:hidden sticky top-0 z-40 glass border-b border-gray-200">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4 text-gray-500" />
              <div className="relative w-7 h-7">
                <Image
                  src="/logo.webp"
                  alt="Logo"
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
              <span className="text-sm font-bold text-navy-950">SiPeRu</span>
            </Link>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
              </button>
              <Link href="/dashboard/mahasiswa/profile" className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-xs font-bold text-navy-700 hover:bg-navy-200 transition-colors">
                {user.name?.charAt(0) || "U"}
              </Link>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>

        {/* Bottom nav - mobile */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-gray-200">
          <div className="flex items-center justify-around py-2 px-2">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-lg
                    transition-all duration-200
                    ${
                      isActive
                        ? "text-navy-900"
                        : "text-gray-400 hover:text-gray-600"
                    }
                  `}
                >
                  <link.icon
                    className={`w-5 h-5 ${
                      isActive ? "text-navy-900" : ""
                    }`}
                  />
                  <span className="text-[10px] font-medium">{link.label}</span>
                  {isActive && (
                    <div className="w-1 h-1 rounded-full bg-yellow-500 mt-0.5" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/dashboard/mahasiswa/profile"
              className={`flex flex-col items-center gap-0.5 py-1.5 px-3 transition-colors ${pathname === '/dashboard/mahasiswa/profile' ? 'text-navy-900' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <User className={`w-5 h-5 ${pathname === '/dashboard/mahasiswa/profile' ? 'text-navy-900' : ''}`} />
              <span className="text-[10px] font-medium">Profil</span>
              {pathname === '/dashboard/mahasiswa/profile' && (
                 <div className="w-1 h-1 rounded-full bg-yellow-500 mt-0.5" />
              )}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
