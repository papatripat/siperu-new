"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  Calendar,
  Users,
  Building2,
  Eye,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Card, { CardHeader, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { mockBookings, mockAdminUser } from "@/lib/mockData";
import { BOOKING_STATUS } from "@/lib/constants";

function ApprovalCard({ booking, onAction }) {
  const [expanded, setExpanded] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const [rejectNote, setRejectNote] = useState("");
  const [actionDone, setActionDone] = useState(null);

  const handleApprove = () => {
    setActionDone("approved");
    onAction?.(booking.id, "approve");
  };

  const handleReject = () => {
    if (!rejectNote.trim()) return;
    setActionDone("rejected");
    onAction?.(booking.id, "reject", rejectNote);
  };

  if (actionDone) {
    return (
      <Card padding="p-5" className="animate-scale-in">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              actionDone === "approved"
                ? "bg-success-100"
                : "bg-danger-100"
            }`}
          >
            {actionDone === "approved" ? (
              <CheckCircle2 className="w-5 h-5 text-success-500" />
            ) : (
              <XCircle className="w-5 h-5 text-danger-500" />
            )}
          </div>
          <div>
            <p className="text-sm font-semibold text-navy-950">
              {actionDone === "approved" ? "Disetujui" : "Ditolak"}
            </p>
            <p className="text-xs text-gray-500">
              {booking.activityName}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="p-0" className="overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-gray-50 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center shrink-0 text-sm font-bold text-navy-700">
            {booking.requester.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-navy-950 truncate">
              {booking.activityName}
            </p>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span className="text-xs text-gray-500">
                {booking.requester.name}
              </span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-400">
                {booking.requester.npm}
              </span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-400">
                {booking.organization}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <Badge status={booking.status} />
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 sm:px-5 pb-5 animate-slide-down">
          <div className="h-px bg-gray-100 mb-4" />

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              {
                icon: Building2,
                label: "Ruangan",
                value: booking.room.name,
              },
              { icon: Calendar, label: "Tanggal", value: booking.date },
              {
                icon: Clock,
                label: "Waktu",
                value: `${booking.timeStart} — ${booking.timeEnd}`,
              },
              {
                icon: Users,
                label: "Peserta",
                value: `${booking.participants} orang`,
              },
            ].map((info) => (
              <div
                key={info.label}
                className="flex items-center gap-2 p-2.5 rounded-lg bg-gray-50"
              >
                <info.icon className="w-4 h-4 text-gray-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400 uppercase">
                    {info.label}
                  </p>
                  <p className="text-xs font-medium text-navy-950 truncate">
                    {info.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          {booking.description && (
            <div className="mb-4">
              <p className="text-xs font-medium text-gray-500 mb-1">
                Deskripsi Kegiatan
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {booking.description}
              </p>
            </div>
          )}

          {/* Documents */}
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-500 mb-2">
              Dokumen Persyaratan
            </p>
            <div className="space-y-2">
              {booking.documents.map((doc, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100"
                >
                  <div className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-navy-600" />
                  </div>
                  <span className="text-sm text-navy-950 flex-1 truncate">
                    {doc}
                  </span>
                  <button className="p-1.5 rounded-md hover:bg-navy-100 text-navy-600 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Rejection notes area */}
          {rejecting && (
            <div className="mb-4 animate-slide-down">
              <Textarea
                label="Alasan Penolakan *"
                placeholder="Jelaskan alasan penolakan..."
                value={rejectNote}
                onChange={(e) => setRejectNote(e.target.value)}
                rows={3}
              />
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-2 pt-2">
            {!rejecting ? (
              <>
                <Button
                  variant="success"
                  size="sm"
                  icon={ThumbsUp}
                  onClick={handleApprove}
                  className="flex-1 sm:flex-none"
                >
                  Setujui
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  icon={ThumbsDown}
                  onClick={() => setRejecting(true)}
                  className="flex-1 sm:flex-none"
                >
                  Tolak
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="danger"
                  size="sm"
                  icon={XCircle}
                  disabled={!rejectNote.trim()}
                  onClick={handleReject}
                  className="flex-1 sm:flex-none"
                >
                  Konfirmasi Tolak
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setRejecting(false);
                    setRejectNote("");
                  }}
                >
                  Batal
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

export default function AdminDashboard() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const pendingCount = mockBookings.filter((b) =>
    [
      BOOKING_STATUS.PENDING_PEMBINA,
      BOOKING_STATUS.PENDING_KAJUR,
      BOOKING_STATUS.PENDING_SARPRAS,
    ].includes(b.status)
  ).length;

  const filteredBookings = mockBookings.filter((b) => {
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "pending"
        ? [
            BOOKING_STATUS.PENDING_PEMBINA,
            BOOKING_STATUS.PENDING_KAJUR,
            BOOKING_STATUS.PENDING_SARPRAS,
          ].includes(b.status)
        : filter === "approved"
        ? b.status === BOOKING_STATUS.APPROVED
        : b.status === BOOKING_STATUS.REJECTED;

    const matchesSearch =
      !searchQuery ||
      b.activityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.requester.name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const stats = [
    {
      label: "Total Diproses",
      value: mockBookings.length,
      icon: BarChart3,
      color: "text-navy-600",
      bg: "bg-navy-50",
    },
    {
      label: "Disetujui",
      value: mockBookings.filter((b) => b.status === BOOKING_STATUS.APPROVED)
        .length,
      icon: CheckCircle2,
      color: "text-success-600",
      bg: "bg-success-100",
    },
    {
      label: "Ditolak",
      value: mockBookings.filter((b) => b.status === BOOKING_STATUS.REJECTED)
        .length,
      icon: XCircle,
      color: "text-danger-600",
      bg: "bg-danger-100",
    },
  ];

  return (
    <DashboardLayout isAdmin user={mockAdminUser}>
      <div className="max-w-4xl mx-auto space-y-6 pb-24 lg:pb-8">
        {/* Header */}
        <div className="animate-fade-in">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-navy-600 bg-navy-50 px-2.5 py-0.5 rounded-full">
              Dosen Pembina
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-navy-950">
            Dashboard Persetujuan
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            <span className="font-semibold text-warning-600">
              {pendingCount} permintaan
            </span>{" "}
            menunggu persetujuan Anda
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 animate-slide-up">
          {stats.map((stat) => (
            <Card key={stat.label} padding="p-4" className="text-center">
              <div
                className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center mx-auto mb-2`}
              >
                <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
              </div>
              <p className="text-xl font-bold text-navy-950">{stat.value}</p>
              <p className="text-[11px] text-gray-500">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari peminjaman atau pemohon..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white
                text-sm text-navy-950 placeholder:text-gray-400
                focus:border-navy-400 transition-all duration-200"
            />
          </div>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-lg p-1 shrink-0">
            {[
              { key: "all", label: "Semua" },
              { key: "pending", label: "Pending" },
              { key: "approved", label: "Disetujui" },
              { key: "rejected", label: "Ditolak" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`
                  px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200
                  ${
                    filter === tab.key
                      ? "bg-white text-navy-950 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Booking list */}
        <div className="space-y-3">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <ApprovalCard key={booking.id} booking={booking} />
            ))
          ) : (
            <Card className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
                <Filter className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">
                Tidak ada peminjaman yang ditemukan
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Coba ubah filter atau kata kunci pencarian
              </p>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
