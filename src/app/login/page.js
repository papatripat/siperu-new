"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { User, Lock, ArrowRight, ExternalLink } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("mahasiswa");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem("isLoggedIn", "true");
      if (role === "mahasiswa") {
        router.push("/dashboard/mahasiswa");
      } else {
        router.push("/dashboard/admin");
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero pattern-overlay relative">
        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
          {/* Top */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.webp"
                  alt="Logo UPN Veteran Jawa Timur"
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="text-xl font-bold text-white">SiPeRu</p>
                <p className="text-xs text-navy-300">
                  Sistem Peminjaman Ruangan
                </p>
              </div>
            </Link>
          </div>

          {/* Center content */}
          <div>
            <h1 className="text-3xl xl:text-4xl font-bold text-white leading-tight mb-4">
              Kelola Peminjaman
              <br />
              Ruangan dengan
              <br />
              <span className="text-yellow-400">Mudah & Cepat</span>
            </h1>
            <p className="text-navy-300 max-w-md leading-relaxed">
              Masuk ke akun Anda untuk mengakses fitur peminjaman ruangan,
              tracking persetujuan, dan manajemen dokumen digital.
            </p>

            {/* Testimonial card */}
            <div className="mt-8 bg-white/10 rounded-xl p-5 border border-white/10 max-w-md backdrop-blur-sm">
              <p className="text-sm text-navy-200 leading-relaxed italic mb-3">
                &ldquo;SiPeRu memudahkan kami mengajukan peminjaman ruangan
                tanpa harus bolak-balik ke BAAK. Proses persetujuan bisa
                dipantau real-time!&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-xs font-bold text-navy-950">
                  AF
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Ahmad Fauzi</p>
                  <p className="text-xs text-navy-400">
                    Ketua HIMTI FIK 2026
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <p className="text-xs text-navy-500">
            © {new Date().getFullYear()} UPN &ldquo;Veteran&rdquo; Jawa Timur
          </p>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="relative w-12 h-12">
              <Image
                src="/logo.webp"
                alt="Logo UPN"
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>
            <div>
              <p className="text-xl font-bold text-navy-950">SiPeRu</p>
              <p className="text-xs text-gray-500">UPN Veteran Jawa Timur</p>
            </div>
          </div>

          {/* Form header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-navy-950 mb-2">
              Masuk ke Akun Anda
            </h2>
            <p className="text-sm text-gray-500">
              Gunakan NPM/NIP dan password untuk melanjutkan
            </p>
          </div>

          {/* Role toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            {[
              { key: "mahasiswa", label: "Mahasiswa" },
              { key: "admin", label: "Dosen / Staff" },
            ].map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRole(r.key)}
                className={`
                  flex-1 py-2 text-sm font-medium rounded-md transition-all duration-200
                  ${role === r.key
                    ? "bg-white text-navy-950 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                  }
                `}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label={role === "mahasiswa" ? "NPM" : "NIP"}
              placeholder={
                role === "mahasiswa" ? "Masukkan NPM Anda" : "Masukkan NIP Anda"
              }
              icon={User}
              value={form.identifier}
              onChange={(e) =>
                setForm({ ...form, identifier: e.target.value })
              }
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Masukkan password"
              icon={Lock}
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-navy-900 focus:ring-navy-400"
                />
                <span className="text-gray-600">Ingat saya</span>
              </label>
              <button type="button" className="text-navy-600 hover:text-navy-800 font-medium">
                Lupa Password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              iconRight={ArrowRight}
              className="w-full"
            >
              Masuk
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 uppercase">atau</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* SSO Button */}
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            icon={ExternalLink}
          >
            Masuk dengan SSO UPN
          </Button>

          {/* Info note */}
          <div className="mt-6 p-4 rounded-xl bg-navy-50 border border-navy-100">
            <p className="text-xs text-navy-700 leading-relaxed">
              <span className="font-semibold">💡 Info:</span> Peran Anda
              (Mahasiswa, Dosen Pembina, Kajur, atau Admin Sarpras) akan
              terdeteksi otomatis berdasarkan NPM/NIP yang terdaftar di sistem
              akademik UPN Veteran Jawa Timur.
            </p>
          </div>

          {/* Back to home */}
          <p className="mt-6 text-center text-sm text-gray-500">
            <Link
              href="/"
              className="text-navy-600 hover:text-navy-800 font-medium"
            >
              ← Kembali ke Beranda
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
