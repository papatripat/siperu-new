"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Calendar,
  Building2,
  HelpCircle,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  ArrowRight,
  QrCode,
  Download,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Card, { CardHeader, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { mockBookings, mockUser } from "@/lib/mockData";
import { STATUS_CONFIG } from "@/lib/constants";

function TimelineTracker({ booking, initialExpanded = true }) {
  const [expanded, setExpanded] = useState(initialExpanded);
  const [ticketOpen, setTicketOpen] = useState(false);
  const isApproved = booking.status === "approved";

  return (
    <>
      <Card padding="p-0" className="overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5 text-navy-700" />
          </div>
          <div className="text-left min-w-0">
            <p className="text-sm font-semibold text-navy-950 truncate">
              {booking.activityName}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400">
                {booking.room.name}
              </span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-400">{booking.date}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          {isApproved && (
            <div
              onClick={(e) => { e.stopPropagation(); setTicketOpen(true); }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-success-50 text-success-600 rounded-lg hover:bg-success-100 transition-colors text-xs font-bold"
            >
              <QrCode className="w-3.5 h-3.5" />
              Lihat Tiket
            </div>
          )}
          <Badge status={booking.status} />
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {/* Timeline */}
      {expanded && (
        <div className="px-4 sm:px-5 pb-5 animate-slide-down">
          <div className="ml-[18px] border-l-2 border-gray-100 space-y-0">
            {booking.timeline.map((step, i) => {
              const isLast = i === booking.timeline.length - 1;
              let icon;
              let iconBg;

              if (step.rejected) {
                icon = <XCircle className="w-4 h-4 text-white" />;
                iconBg = "bg-danger-500";
              } else if (step.done) {
                icon = <CheckCircle2 className="w-4 h-4 text-white" />;
                iconBg = "bg-success-500";
              } else if (step.active) {
                icon = <Clock className="w-4 h-4 text-navy-950" />;
                iconBg = "bg-yellow-400 ring-4 ring-yellow-100";
              } else {
                icon = (
                  <div className="w-2 h-2 rounded-full bg-gray-300" />
                );
                iconBg = "bg-gray-100";
              }

              return (
                <div key={i} className="relative pl-6 pb-5 last:pb-0">
                  {/* Node */}
                  <div
                    className={`absolute -left-[13px] top-0 w-6 h-6 rounded-full flex items-center justify-center ${iconBg}`}
                  >
                    {icon}
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p
                        className={`text-sm font-medium ${
                          step.active
                            ? "text-navy-950"
                            : step.rejected
                            ? "text-danger-600"
                            : step.done
                            ? "text-gray-700"
                            : "text-gray-400"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.active && (
                        <span className="animate-pulse-soft text-[10px] font-semibold text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">
                          Menunggu
                        </span>
                      )}
                    </div>
                    {step.time && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        {step.time}
                      </p>
                    )}
                    {step.approver && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        oleh {step.approver}
                      </p>
                    )}
                    {step.note && (
                      <div className="mt-2 p-2.5 rounded-lg bg-danger-100 border border-danger-200">
                        <p className="text-xs text-danger-700">
                          <AlertCircle className="w-3 h-3 inline mr-1" />
                          {step.note}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>

    {/* Ticket Modal */}
    {ticketOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-sm animate-fade-in" onClick={() => setTicketOpen(false)}>
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden animate-scale-in" onClick={e => e.stopPropagation()}>
          <div className="bg-gradient-to-br from-navy-900 to-navy-700 p-6 text-center text-white relative">
            <button className="absolute top-4 right-4 text-white/70 hover:text-white" onClick={() => setTicketOpen(false)}>
              <XCircle className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-1">Tiket Peminjaman</h3>
            <p className="text-navy-200 text-xs">Tunjukkan QR Code ini kepada satpam atau Admin Sarpras</p>
          </div>
          
          <div className="p-6">
            <div className="flex justify-center mb-6">
              <div className="w-48 h-48 bg-white border-4 border-gray-100 rounded-xl flex items-center justify-center shadow-inner relative overflow-hidden">
                <QrCode className="w-32 h-32 text-navy-950" />
                <div className="absolute top-4 left-4 w-4 h-4 border-t-4 border-l-4 border-navy-900"></div>
                <div className="absolute top-4 right-4 w-4 h-4 border-t-4 border-r-4 border-navy-900"></div>
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b-4 border-l-4 border-navy-900"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b-4 border-r-4 border-navy-900"></div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm font-bold text-navy-950">{booking.activityName}</p>
                <p className="text-xs text-gray-500 mt-1">{booking.requester?.name} - {booking.organization}</p>
              </div>
              
              <div className="h-px w-full border-t border-dashed border-gray-200"></div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Ruangan</p>
                  <p className="font-semibold text-navy-950">{booking.room.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Tanggal</p>
                  <p className="font-semibold text-navy-950">{booking.date}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Waktu</p>
                  <p className="font-semibold text-navy-950">{booking.timeStart} - {booking.timeEnd}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">ID Booking</p>
                  <p className="font-semibold text-navy-950 uppercase">{booking.id}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <Button className="w-full" icon={Download}>Unduh Tiket (PDF)</Button>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
  );
}

export default function MahasiswaDashboard() {
  const user = mockUser;
  const activeBookings = mockBookings.filter(
    (b) =>
      b.requester.npm === user.npm &&
      !["approved", "rejected"].includes(b.status)
  );
  const recentBookings = mockBookings.filter(
    (b) => b.requester.npm === user.npm
  );

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Selamat Pagi" : hour < 17 ? "Selamat Siang" : "Selamat Malam";

  return (
    <DashboardLayout user={user}>
      <div className="max-w-4xl mx-auto space-y-6 pb-24 lg:pb-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-xl sm:text-2xl font-bold text-navy-950">
            {greeting}, {user.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Kamu punya{" "}
            <span className="font-semibold text-navy-700">
              {activeBookings.length} peminjaman aktif
            </span>{" "}
            yang sedang diproses
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 animate-slide-up">
          {[
            {
              icon: Calendar,
              label: "Riwayat",
              color: "text-navy-600",
              bg: "bg-navy-50",
              href: "#history",
            },
            {
              icon: Building2,
              label: "Ruangan",
              color: "text-yellow-600",
              bg: "bg-yellow-50",
              href: "/rooms",
            },
            {
              icon: HelpCircle,
              label: "Bantuan",
              color: "text-success-600",
              bg: "bg-success-100",
              href: "/dashboard/mahasiswa/bantuan",
            },
          ].map((action) => (
            <Link key={action.label} href={action.href}>
              <Card hover className="text-center cursor-pointer">
                <div
                  className={`w-10 h-10 rounded-xl ${action.bg} flex items-center justify-center mx-auto mb-2`}
                >
                  <action.icon className={`w-5 h-5 ${action.color}`} />
                </div>
                <p className="text-xs font-medium text-gray-700">
                  {action.label}
                </p>
              </Card>
            </Link>
          ))}
        </div>

        {/* Active Bookings Timeline */}
        <div>
          <h2 className="text-base font-semibold text-navy-950 mb-3">
            Peminjaman Aktif
          </h2>
          <div className="space-y-3">
            {activeBookings.length > 0 ? (
              activeBookings.map((booking) => (
                <TimelineTracker key={booking.id} booking={booking} />
              ))
            ) : (
              <Card className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mb-1">
                  Belum ada peminjaman aktif
                </p>
                <p className="text-xs text-gray-400">
                  Mulai ajukan peminjaman ruangan sekarang
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Recent History */}
        <div id="history">
          <CardHeader>
            <CardTitle>Riwayat Peminjaman</CardTitle>
          </CardHeader>
          <div className="space-y-2.5">
            {mockBookings.slice(0, 5).map((booking) => (
              <TimelineTracker key={booking.id} booking={booking} initialExpanded={false} />
            ))}
          </div>
        </div>

        {/* FAB */}
        <Link
          href="/booking/form"
          className="fixed bottom-20 right-4 lg:bottom-8 lg:right-8 z-30"
        >
          <button className="w-14 h-14 rounded-2xl gradient-gold shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 group">
            <Plus className="w-6 h-6 text-navy-950 group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </Link>
      </div>
    </DashboardLayout>
  );
}
