"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  LogOut,
  Settings,
  ChevronRight,
  Shield,
  Bell
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { mockUser } from "@/lib/mockData";

export default function ProfilePage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <DashboardLayout user={mockUser}>
      <div className="max-w-3xl mx-auto space-y-6 pb-24 lg:pb-8">
        
        {/* Header Title */}
        <div className="animate-fade-in mb-6">
          <h1 className="text-2xl font-bold text-navy-950">Profil Mahasiswa</h1>
          <p className="text-sm text-gray-500">Kelola data pribadi dan preferensi aplikasi</p>
        </div>

        {/* KTM Digital Card (Glassmorphism) */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-white p-6 sm:p-8 shadow-xl animate-slide-up pattern-overlay">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <User className="w-40 h-40" />
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 backdrop-blur-sm shrink-0 overflow-hidden">
               {/* Just use a placeholder avatar */}
               <div className="w-full h-full bg-navy-500 flex items-center justify-center text-4xl font-bold text-yellow-400">
                  {mockUser.name.charAt(0)}
               </div>
            </div>
            
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-2xl font-bold mb-1">{mockUser.name}</h2>
              <p className="text-yellow-400 font-mono text-lg mb-4">{mockUser.npm}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-navy-300 text-xs uppercase tracking-wider mb-0.5">Program Studi</p>
                  <p className="font-medium">{mockUser.major}</p>
                </div>
                <div>
                  <p className="text-navy-300 text-xs uppercase tracking-wider mb-0.5">Fakultas</p>
                  <p className="font-medium">{mockUser.faculty}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
          
          {/* Data Pribadi */}
          <div className="md:col-span-2 space-y-6">
            <Card padding="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-navy-950 flex items-center gap-2">
                  <User className="w-5 h-5 text-navy-600" /> Data Pribadi
                </h3>
                <Button variant="outline" size="sm">Edit Profil</Button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Email Kampus</p>
                    <p className="text-sm font-medium text-navy-950">{mockUser.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Nomor Telepon</p>
                    <p className="text-sm font-medium text-navy-950">+62 812-3456-7890</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">Alamat</p>
                    <p className="text-sm font-medium text-navy-950">Jl. Rungkut Madya No.1, Gn. Anyar, Surabaya</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Pengaturan & Info */}
          <div className="space-y-6">
            <Card padding="p-0">
              <div className="p-5 border-b border-gray-100">
                <h3 className="text-base font-semibold text-navy-950">Pengaturan Aplikasi</h3>
              </div>
              <div className="p-2">
                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer" onClick={() => setNotificationsEnabled(!notificationsEnabled)}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center">
                      <Bell className="w-4 h-4 text-yellow-600" />
                    </div>
                    <span className="text-sm font-medium text-navy-950">Notifikasi</span>
                  </div>
                  {/* Toggle Switch */}
                  <div className={`w-11 h-6 rounded-full transition-colors flex items-center px-1 ${notificationsEnabled ? "bg-success-500" : "bg-gray-300"}`}>
                     <div className={`w-4 h-4 bg-white rounded-full transition-transform ${notificationsEnabled ? "translate-x-5" : "translate-x-0"}`} />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-navy-600" />
                    </div>
                    <span className="text-sm font-medium text-navy-950">Keamanan & Password</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </Card>

            <Link href="/" onClick={() => localStorage.removeItem("isLoggedIn")} className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-danger-50 text-danger-600 font-semibold hover:bg-danger-100 transition-colors mt-6">
              <LogOut className="w-5 h-5" /> Keluar dari SiPeRu
            </Link>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
