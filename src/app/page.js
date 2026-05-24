"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Zap,
  Clock,
  FileCheck,
  Building2,
  CalendarCheck,
  Users,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

function AnimatedCounter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative gradient-hero pattern-overlay min-h-[90vh] flex items-center pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse-soft" />
                <span className="text-xs font-medium text-navy-200">
                  Sistem Peminjaman Digital UPN Veteran Jatim
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
                Peminjaman Ruangan{" "}
                <span className="text-yellow-400">Tanpa Ribet</span>
              </h1>

              <p className="text-base sm:text-lg text-navy-300 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                Ajukan peminjaman ruangan kampus secara digital. Pantau status
                persetujuan real-time dari Dosen Pembina hingga Admin Sarpras
                — semua dalam satu platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <Link href="/booking/form">
                  <Button variant="accent" size="lg" iconRight={ArrowRight}>
                    Mulai Pinjam Sekarang
                  </Button>
                </Link>
                <Link href="/rooms">
                  <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                    Lihat Ruangan
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start">
                {[
                  "Proses 3 Langkah",
                  "Multi-Level Approval",
                  "Tracking Real-time",
                ].map((text) => (
                  <div key={text} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400" />
                    <span className="text-xs text-navy-300">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="hidden lg:flex justify-center animate-slide-up">
              <div className="relative">
                {/* Main card mockup */}
                <div className="w-80 bg-white rounded-2xl shadow-xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center">
                      <CalendarCheck className="w-5 h-5 text-navy-700" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-950">Peminjaman Baru</p>
                      <p className="text-xs text-gray-400">Seminar Nasional IT</p>
                    </div>
                  </div>

                  {/* Timeline mini */}
                  <div className="space-y-3 mb-4">
                    {[
                      { label: "Diajukan", done: true },
                      { label: "Pembina", done: true },
                      { label: "Kajur/Wadek", done: false, active: true },
                      { label: "Sarpras", done: false },
                    ].map((step, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                            ${step.done
                              ? "bg-success-500 text-white"
                              : step.active
                              ? "bg-yellow-500 text-navy-950 ring-4 ring-yellow-100"
                              : "bg-gray-100 text-gray-400"
                            }
                          `}
                        >
                          {step.done ? "✓" : i + 1}
                        </div>
                        <span
                          className={`text-sm ${
                            step.active
                              ? "text-navy-950 font-medium"
                              : step.done
                              ? "text-gray-500"
                              : "text-gray-400"
                          }`}
                        >
                          {step.label}
                        </span>
                        {step.active && (
                          <span className="ml-auto text-[10px] font-medium text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">
                            Menunggu
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-gray-100 my-3" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Ruang Rapat FIK Lt.3</span>
                    <span className="text-xs font-medium text-navy-700">5 Jun 2026</span>
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 bg-success-500 text-white rounded-xl px-4 py-2 shadow-lg transform -rotate-3 animate-bounce-subtle">
                  <p className="text-xs font-bold">✓ Disetujui</p>
                </div>

                {/* Floating stats */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl px-4 py-3 shadow-lg border border-gray-100">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Hari ini</p>
                  <p className="text-xl font-bold text-navy-950">12</p>
                  <p className="text-xs text-success-500 font-medium">Booking aktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            className="w-full h-12 sm:h-16 lg:h-20"
            preserveAspectRatio="none"
          >
            <path
              fill="#f4f5f8"
              d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,60 1440,40 L1440,80 L0,80 Z"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-4 sm:py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Building2,
                value: 24,
                label: "Ruangan Tersedia",
                color: "text-navy-700",
                bg: "bg-navy-50",
              },
              {
                icon: CalendarCheck,
                value: 128,
                label: "Peminjaman Aktif",
                color: "text-yellow-600",
                bg: "bg-yellow-50",
              },
              {
                icon: Users,
                value: 5200,
                suffix: "+",
                label: "Pengguna Terdaftar",
                color: "text-success-600",
                bg: "bg-success-100",
              },
            ].map((stat) => (
              <Card key={stat.label} hover className="text-center">
                <div
                  className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-3`}
                >
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-navy-950 mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix || ""} />
                </p>
                <p className="text-xs sm:text-sm text-gray-500">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 mb-3">
              Fitur Unggulan Kami
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Dirancang untuk menyederhanakan proses birokrasi peminjaman ruangan
              di lingkungan kampus
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Booking Cepat",
                desc: "Ajukan peminjaman ruangan dalam 3 langkah mudah. Isi detail, pilih ruangan & waktu, upload berkas — selesai.",
                color: "text-yellow-600",
                bg: "bg-yellow-50",
              },
              {
                icon: Clock,
                title: "Tracking Real-time",
                desc: "Pantau status persetujuan dari Dosen Pembina, Kajur, hingga Admin Sarpras secara langsung melalui timeline visual.",
                color: "text-navy-600",
                bg: "bg-navy-50",
              },
              {
                icon: FileCheck,
                title: "Dokumen Digital",
                desc: "Upload surat persyaratan dan rundown acara secara digital. Tidak perlu lagi antri ke BAAK untuk menyerahkan berkas.",
                color: "text-success-600",
                bg: "bg-success-100",
              },
            ].map((feature) => (
              <Card key={feature.title} hover padding="p-6">
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
                >
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-navy-950 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 mb-3">
              Cara Kerja SiPeRu
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Proses peminjaman yang transparan dan terstruktur
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {[
              {
                step: "01",
                title: "Isi Formulir",
                desc: "Lengkapi detail kegiatan, jumlah peserta, dan tujuan acara",
              },
              {
                step: "02",
                title: "Pilih Ruangan",
                desc: "Pilih ruangan dan waktu yang sesuai dari jadwal yang tersedia",
              },
              {
                step: "03",
                title: "Upload Berkas",
                desc: "Unggah surat persyaratan dan dokumen pendukung lainnya",
              },
              {
                step: "04",
                title: "Tunggu Persetujuan",
                desc: "Pantau status dari Pembina → Kajur → Sarpras via timeline",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl gradient-navy flex items-center justify-center mx-auto mb-4 shadow-md">
                    <span className="text-lg font-bold text-yellow-400">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-navy-950 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                {i < 3 && (
                  <ChevronRight className="hidden lg:block absolute top-7 -right-2 w-4 h-4 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-navy rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden pattern-overlay">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Siap Memulai?
              </h2>
              <p className="text-navy-300 max-w-lg mx-auto mb-8">
                Daftar sekarang dan nikmati kemudahan peminjaman ruangan kampus
                secara digital. Tidak perlu lagi antri di BAAK!
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
                <Link href="/login">
                  <Button variant="accent" size="lg" iconRight={ArrowRight}>
                    Masuk Sekarang
                  </Button>
                </Link>
                <Link href="/rooms">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Jelajahi Ruangan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
