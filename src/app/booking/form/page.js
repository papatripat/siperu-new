"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Users,
  Clock,
  MapPin,
  Monitor,
  Thermometer,
  Wifi,
  Volume2,
  Plug,
  PenTool,
  CheckCircle2,
  Send,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input, { Textarea, Select } from "@/components/ui/Input";
import Stepper from "@/components/ui/Stepper";
import FileDropzone from "@/components/ui/FileDropzone";
import { mockRooms, mockUser, mockOrganizations } from "@/lib/mockData";

const amenityIcons = {
  projector: Monitor,
  ac: Thermometer,
  whiteboard: PenTool,
  sound_system: Volume2,
  wifi: Wifi,
  power_outlet: Plug,
};

const amenityLabels = {
  projector: "Proyektor",
  ac: "AC",
  whiteboard: "Whiteboard",
  sound_system: "Sound System",
  wifi: "WiFi",
  power_outlet: "Stop Kontak",
};

const timeSlots = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

const STEPS = ["Detail Kegiatan", "Waktu & Ruang", "Upload Berkas"];

function generateCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  return days;
}

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRoomId = searchParams.get("roomId") || "";

  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    activityName: "",
    description: "",
    participants: "",
    organization: "",
    responsible: mockUser.name,
    date: "",
    timeStart: "",
    timeEnd: "",
    roomId: initialRoomId,
    kebutuhan: "",
    suratPeminjaman: [],
    sik: [],
    tor: [],
    fotoLokasi: [],
    agreed: false,
  });

  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());
  const calendarDays = generateCalendarDays(calYear, calMonth);
  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  const selectedRoom = mockRooms.find((r) => r.id === form.roomId);
  const isCustomRoom = selectedRoom?.category === "custom";

  const updateForm = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const canNext = () => {
    if (step === 0)
      return form.activityName && form.participants && form.organization;
    if (step === 1) return form.date && form.timeStart && form.timeEnd && form.roomId;
    if (step === 2) {
      const hasBasicDocs = form.suratPeminjaman.length > 0 && form.sik.length > 0 && form.tor.length > 0;
      const hasPhoto = isCustomRoom ? form.fotoLokasi.length > 0 : true;
      return hasBasicDocs && hasPhoto && form.kebutuhan.trim() !== "" && form.agreed;
    }
    return false;
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <DashboardLayout user={mockUser}>
        <div className="max-w-lg mx-auto text-center py-16 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-success-500" />
          </div>
          <h1 className="text-2xl font-bold text-navy-950 mb-3">
            Peminjaman Berhasil Diajukan! 🎉
          </h1>
          <p className="text-sm text-gray-500 mb-2 leading-relaxed">
            Pengajuan peminjaman ruangan <strong>{selectedRoom?.name}</strong>{" "}
            untuk kegiatan <strong>{form.activityName}</strong> telah
            dikirim.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Status saat ini:{" "}
            <span className="font-semibold text-warning-600">
              Menunggu Persetujuan Pembina
            </span>
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
            <Link href="/dashboard/mahasiswa">
              <Button variant="primary" icon={ArrowLeft}>
                Ke Dashboard
              </Button>
            </Link>
              <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false);
                setStep(0);
                setForm({
                  activityName: "",
                  description: "",
                  participants: "",
                  organization: "",
                  responsible: mockUser.name,
                  date: "",
                  timeStart: "",
                  timeEnd: "",
                  roomId: initialRoomId,
                  kebutuhan: "",
                  suratPeminjaman: [],
                  sik: [],
                  tor: [],
                  fotoLokasi: [],
                  agreed: false,
                });
              }}
            >
              Ajukan Lagi
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout user={mockUser}>
      <div className="max-w-2xl mx-auto pb-24 lg:pb-8">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/dashboard/mahasiswa"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy-700 mb-3 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Kembali
          </Link>
          <h1 className="text-xl font-bold text-navy-950">
            Ajukan Peminjaman Ruangan
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Lengkapi formulir di bawah ini untuk mengajukan peminjaman
          </p>
        </div>

        {/* Stepper */}
        <div className="mb-8">
          <Stepper steps={STEPS} currentStep={step} />
        </div>

        {/* Step Content */}
        <div className="animate-fade-in">
          {/* Step 1: Detail Kegiatan */}
          {step === 0 && (
            <Card padding="p-5 sm:p-6" className="space-y-4">
              <h2 className="text-base font-semibold text-navy-950 mb-2">
                Detail Kegiatan
              </h2>
              <Input
                label="Nama Kegiatan *"
                placeholder="Contoh: Seminar Nasional Teknologi Informasi 2026"
                value={form.activityName}
                onChange={(e) => updateForm("activityName", e.target.value)}
              />
              <Textarea
                label="Deskripsi / Tujuan"
                placeholder="Jelaskan tujuan kegiatan secara singkat"
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Jumlah Peserta *"
                  type="number"
                  placeholder="30"
                  value={form.participants}
                  onChange={(e) => updateForm("participants", e.target.value)}
                />
                <Select
                  label="Organisasi *"
                  placeholder="Pilih organisasi"
                  value={form.organization}
                  onChange={(e) => updateForm("organization", e.target.value)}
                  options={mockOrganizations.map((o) => ({
                    value: o,
                    label: o,
                  }))}
                />
              </div>
              <Input
                label="Penanggung Jawab"
                value={form.responsible}
                disabled
                className="opacity-60"
              />
            </Card>
          )}

          {/* Step 2: Waktu & Ruang */}
          {step === 1 && (
            <div className="space-y-4">
              {/* Calendar */}
              <Card padding="p-5 sm:p-6">
                <h2 className="text-base font-semibold text-navy-950 mb-4">
                  Pilih Tanggal
                </h2>
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() => {
                      if (calMonth === 0) {
                        setCalMonth(11);
                        setCalYear(calYear - 1);
                      } else setCalMonth(calMonth - 1);
                    }}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-semibold text-navy-950">
                    {monthNames[calMonth]} {calYear}
                  </span>
                  <button
                    onClick={() => {
                      if (calMonth === 11) {
                        setCalMonth(0);
                        setCalYear(calYear + 1);
                      } else setCalMonth(calMonth + 1);
                    }}
                    className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors rotate-180"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map(
                    (d) => (
                      <span
                        key={d}
                        className="text-xs font-medium text-gray-400 py-1"
                      >
                        {d}
                      </span>
                    )
                  )}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((day, i) => {
                    if (!day)
                      return <div key={`empty-${i}`} className="h-9" />;

                    const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    const isSelected = form.date === dateStr;
                    const isPast = new Date(dateStr) < new Date(today.toDateString());
                    const isToday = dateStr === today.toISOString().split("T")[0];

                    return (
                      <button
                        key={day}
                        disabled={isPast}
                        onClick={() => updateForm("date", dateStr)}
                        className={`
                          h-9 rounded-lg text-sm font-medium transition-all duration-150
                          ${isPast ? "text-gray-300 cursor-not-allowed" : "hover:bg-navy-50 cursor-pointer"}
                          ${isSelected ? "bg-navy-900 text-white hover:bg-navy-800" : ""}
                          ${isToday && !isSelected ? "ring-2 ring-yellow-400 text-navy-900" : ""}
                        `}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </Card>

              {/* Time slots */}
              <Card padding="p-5 sm:p-6">
                <h2 className="text-base font-semibold text-navy-950 mb-4">
                  Pilih Waktu
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="Mulai"
                    value={form.timeStart}
                    onChange={(e) => updateForm("timeStart", e.target.value)}
                    placeholder="Pilih jam mulai"
                    options={timeSlots.map((t) => ({ value: t, label: t }))}
                  />
                  <Select
                    label="Selesai"
                    value={form.timeEnd}
                    onChange={(e) => updateForm("timeEnd", e.target.value)}
                    placeholder="Pilih jam selesai"
                    options={timeSlots
                      .filter((t) => t > form.timeStart)
                      .map((t) => ({ value: t, label: t }))}
                  />
                </div>
              </Card>

              {/* Room selection */}
              <Card padding="p-5 sm:p-6">
                <h2 className="text-base font-semibold text-navy-950 mb-4">
                  Pilih Ruangan
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {mockRooms
                    .filter((r) => r.available)
                    .map((room) => {
                      const isSelected = form.roomId === room.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => updateForm("roomId", room.id)}
                          className={`
                            w-full text-left p-4 rounded-xl border-2 transition-all duration-200
                            ${
                              isSelected
                                ? "border-navy-400 bg-navy-50"
                                : "border-gray-100 bg-white hover:border-gray-200"
                            }
                          `}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-5 h-5 rounded-full border-2 mt-0.5 shrink-0 flex items-center justify-center
                                ${isSelected ? "border-navy-600 bg-navy-600" : "border-gray-300"}
                              `}
                            >
                              {isSelected && (
                                <div className="w-2 h-2 rounded-full bg-white" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-navy-950">
                                {room.name}
                              </p>
                              <p className="text-xs text-gray-400 mt-0.5">
                                {room.building} — {room.floor}
                              </p>
                              <div className="flex items-center gap-3 mt-2 flex-wrap">
                                <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                                  <Users className="w-3 h-3" />
                                  {room.capacity} orang
                                </span>
                                {room.amenities.slice(0, 3).map((a) => {
                                  const Icon = amenityIcons[a];
                                  return (
                                    <span
                                      key={a}
                                      className="inline-flex items-center gap-1 text-xs text-gray-500"
                                    >
                                      {Icon && <Icon className="w-3 h-3" />}
                                      {amenityLabels[a]}
                                    </span>
                                  );
                                })}
                                {room.amenities.length > 3 && (
                                  <span className="text-xs text-gray-400">
                                    +{room.amenities.length - 3} lainnya
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                </div>
              </Card>
            </div>
          )}

          {/* Step 3: Upload Berkas & Birokrasi */}
          {step === 2 && (
            <div className="space-y-4">
              <Card padding="p-5 sm:p-6" className="space-y-5">
                <h2 className="text-base font-semibold text-navy-950">
                  Persyaratan Birokrasi
                </h2>
                
                <div className="space-y-4">
                  <Textarea
                    label="Kebutuhan (Needs) *"
                    placeholder="Jelaskan kebutuhan spesifik untuk kegiatan ini (misal: penataan kursi, AC dihidupkan 30 menit sebelum, dll)"
                    value={form.kebutuhan}
                    onChange={(e) => updateForm("kebutuhan", e.target.value)}
                    rows={3}
                  />

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wider">Dokumen Wajib</p>
                    <div className="space-y-4">
                      <FileDropzone
                        label="Surat Peminjaman (PDF) *"
                        onFileSelect={(files) => updateForm("suratPeminjaman", files)}
                      />
                      <FileDropzone
                        label="SIK - Surat Izin Kegiatan (PDF) *"
                        onFileSelect={(files) => updateForm("sik", files)}
                      />
                      <FileDropzone
                        label="TOR / Proposal Kegiatan (PDF) *"
                        onFileSelect={(files) => updateForm("tor", files)}
                      />
                    </div>
                  </div>

                  {isCustomRoom && (
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-xs font-medium text-gray-500 mb-3 uppercase tracking-wider">Persyaratan Area Custom</p>
                      <FileDropzone
                        label="Foto Lokasi yang Dituju (JPG/PNG) *"
                        onFileSelect={(files) => updateForm("fotoLokasi", files)}
                      />
                    </div>
                  )}
                </div>
              </Card>

              {/* Summary */}
              <Card padding="p-5 sm:p-6">
                <h2 className="text-base font-semibold text-navy-950 mb-4">
                  Ringkasan Peminjaman
                </h2>
                <div className="space-y-3 text-sm">
                  {[
                    { label: "Kegiatan", value: form.activityName },
                    { label: "Organisasi", value: form.organization },
                    { label: "Peserta", value: `${form.participants} orang` },
                    { label: "Ruangan", value: selectedRoom?.name || "-" },
                    { label: "Tanggal", value: form.date || "-" },
                    {
                      label: "Waktu",
                      value:
                        form.timeStart && form.timeEnd
                          ? `${form.timeStart} — ${form.timeEnd}`
                          : "-",
                    },
                    {
                      label: "Status Berkas",
                      value: form.suratPeminjaman.length && form.sik.length && form.tor.length 
                        ? <span className="text-green-600 font-medium flex items-center justify-end"><CheckCircle2 className="w-4 h-4 mr-1"/> Lengkap</span> 
                        : <span className="text-red-500 font-medium">Belum Lengkap</span>,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex justify-between items-start"
                    >
                      <span className="text-gray-500">{item.label}</span>
                      <span className="text-navy-950 font-medium text-right max-w-[60%]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Agreement */}
              <label className="flex items-start gap-3 p-4 rounded-xl bg-navy-50 border border-navy-100 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.agreed}
                  onChange={(e) => updateForm("agreed", e.target.checked)}
                  className="mt-0.5 rounded border-gray-300 text-navy-900"
                />
                <span className="text-xs text-navy-700 leading-relaxed">
                  Saya menyatakan bahwa data yang diisi adalah benar dan saya
                  bertanggung jawab atas penggunaan ruangan sesuai ketentuan
                  yang berlaku di UPN Veteran Jawa Timur.
                </span>
              </label>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6 gap-3">
          {step > 0 ? (
            <Button
              variant="outline"
              icon={ArrowLeft}
              onClick={() => setStep(step - 1)}
            >
              Sebelumnya
            </Button>
          ) : (
            <div />
          )}
          {step < STEPS.length - 1 ? (
            <Button
              variant="primary"
              iconRight={ArrowRight}
              disabled={!canNext()}
              onClick={() => setStep(step + 1)}
            >
              Selanjutnya
            </Button>
          ) : (
            <Button
              variant="accent"
              icon={Send}
              disabled={!canNext()}
              loading={submitting}
              onClick={handleSubmit}
            >
              Ajukan Peminjaman
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function BookingFormPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <BookingFormContent />
    </Suspense>
  );
}
