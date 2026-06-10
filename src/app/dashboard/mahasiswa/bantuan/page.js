"use client";

import { useState } from "react";
import { 
  Search, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Send,
  HelpCircle,
  FileText
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { mockUser } from "@/lib/mockData";

const faqs = [
  {
    q: "Berapa lama proses persetujuan peminjaman ruangan?",
    a: "Proses persetujuan biasanya memakan waktu 1-3 hari kerja tergantung dari kelengkapan berkas dan kecepatan respon dari Dosen Pembina, Kajur, dan Admin Sarpras."
  },
  {
    q: "Apakah saya bisa membatalkan pengajuan?",
    a: "Ya, Anda dapat membatalkan pengajuan selama statusnya masih 'Menunggu Persetujuan Pembina'. Jika sudah disetujui, harap hubungi Admin Sarpras secara langsung."
  },
  {
    q: "Dokumen apa saja yang wajib diunggah?",
    a: "Anda diwajibkan mengunggah Surat Peminjaman resmi, SIK (Surat Izin Kegiatan), dan TOR (Term of Reference) / Proposal Kegiatan dalam format PDF."
  },
  {
    q: "Bagaimana jika pengajuan saya ditolak?",
    a: "Jika ditolak, Anda dapat melihat alasan penolakan pada halaman detail status peminjaman. Anda dapat memperbaiki berkas atau memilih ruangan/waktu lain, lalu mengajukan ulang."
  }
];

export default function BantuanPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, sender: "admin", text: "Halo! Ada yang bisa kami bantu terkait peminjaman ruangan?", time: "10:00" }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    
    // Add user message
    const newMsg = {
      id: messages.length + 1,
      sender: "user",
      text: chatMessage,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMsg]);
    setChatMessage("");
    
    // Simulate admin reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: "admin",
        text: "Terima kasih atas pertanyaannya. Saat ini admin sedang offline (simulasi mode). Kami akan segera membalas pesan Anda.",
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1000);
  };

  return (
    <DashboardLayout user={mockUser}>
      <div className="max-w-5xl mx-auto space-y-6 pb-24 lg:pb-8">
        
        {/* Header */}
        <div className="animate-fade-in mb-6">
          <h1 className="text-2xl font-bold text-navy-950">Pusat Bantuan</h1>
          <p className="text-sm text-gray-500">Temukan jawaban atas pertanyaan Anda atau hubungi admin</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-start">
          
          {/* FAQ Section */}
          <div className="space-y-4 animate-slide-up">
            <Card padding="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-navy-600" />
                </div>
                <h2 className="text-lg font-bold text-navy-950">FAQ & Panduan</h2>
              </div>
              
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div 
                    key={index} 
                    className="border border-gray-100 rounded-xl overflow-hidden transition-all duration-200"
                  >
                    <button
                      className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    >
                      <span className="text-sm font-semibold text-navy-950 pr-4">{faq.q}</span>
                      {openFaq === index ? (
                        <ChevronUp className="w-4 h-4 text-navy-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                      )}
                    </button>
                    
                    {openFaq === index && (
                      <div className="p-4 pt-0 text-sm text-gray-500 bg-white border-t border-gray-50 leading-relaxed animate-slide-down">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Live Chat Section */}
          <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
            <Card padding="p-0" className="flex flex-col h-[500px]">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-success-100 flex items-center justify-center relative">
                  <MessageSquare className="w-5 h-5 text-success-600" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success-500 border-2 border-white rounded-full"></span>
                </div>
                <div>
                  <h2 className="text-sm font-bold text-navy-950">Live Chat Admin</h2>
                  <p className="text-xs text-success-600 font-medium">Online</p>
                </div>
              </div>
              
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                    <div 
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.sender === "user" 
                          ? "bg-navy-600 text-white rounded-tr-sm" 
                          : "bg-white border border-gray-100 text-navy-950 rounded-tl-sm shadow-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>
              
              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Ketik pesan Anda di sini..."
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-navy-400 focus:ring-1 focus:ring-navy-400 transition-all"
                  />
                  <button 
                    type="submit"
                    disabled={!chatMessage.trim()}
                    className="w-10 h-10 rounded-xl bg-navy-600 text-white flex items-center justify-center hover:bg-navy-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </form>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
