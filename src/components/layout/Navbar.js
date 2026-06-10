"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, LogIn, User } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/rooms", label: "Ruangan" },
  { href: "/dashboard/mahasiswa", label: "Dashboard" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${
          scrolled
            ? "glass-dark shadow-lg py-2"
            : "bg-transparent py-4"
        }
      `}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9">
              <Image
                src="/logo.webp"
                alt="Logo UPN Veteran Jawa Timur"
                fill
                className="object-contain"
                sizes="36px"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-white leading-tight">
                SiPeRu
              </span>
              <span className="text-[10px] text-navy-300 leading-tight hidden sm:block">
                UPN Veteran Jawa Timur
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-navy-200 hover:text-white
                  rounded-lg hover:bg-white/10 transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <Link href="/dashboard/mahasiswa">
                <Button variant="accent" size="sm" icon={User}>
                  Dashboard
                </Button>
              </Link>
            ) : (
              <Link href="/login">
                <Button variant="accent" size="sm" icon={LogIn}>
                  Masuk
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4 animate-slide-down">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-navy-200 hover:text-white
                    rounded-lg hover:bg-white/10 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 px-4">
                {isLoggedIn ? (
                  <Link href="/dashboard/mahasiswa" onClick={() => setMobileOpen(false)}>
                    <Button variant="accent" size="md" icon={User} className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="accent" size="md" icon={LogIn} className="w-full">
                      Masuk
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
