/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, BookOpen, FileSpreadsheet, ListChecks, Check, ShieldCheck, Mail, ArrowRight } from "lucide-react";

interface FreeResource {
  id: string;
  title: string;
  category: string;
  format: "PDF" | "XLSX" | "JSON";
  size: string;
  description: string;
  icon: any;
}

export default function Resources() {
  const [selectedResource, setSelectedResource] = useState<FreeResource | null>(null);
  const [email, setEmail] = useState("");
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [success, setSuccess] = useState(false);

  const resources: FreeResource[] = [
    {
      id: "website-anatomy",
      title: "Cẩm Nang Giải Phẫu Website Doanh Nghiệp Chuẩn SEO On-Page",
      category: "Website & SEO",
      format: "PDF",
      size: "8.4 MB",
      description: "Tài liệu dài 45 trang bóc tách toàn bộ cấu trúc on-page, thẻ tiêu đề, Schema và kỹ thuật tối ưu hóa tốc độ tải trang dưới 1.5 giây cho SME.",
      icon: BookOpen
    },
    {
      id: "keyword-map",
      title: "Bộ Từ Khóa Bản Đồ Hành Vi Thống Trị Doanh Thu Ngành Nội Thất",
      category: "SEO & Keyword Research",
      format: "XLSX",
      size: "1.2 MB",
      description: "Bảng Excel chứa 500+ từ khóa hành vi mua sắm thực, từ khóa sỉ, phân bổ phễu từ khóa giúp kéo traffic mua hàng ngay thay vì traffic ảo.",
      icon: FileSpreadsheet
    },
    {
      id: "ai-prompt-scrip",
      title: "Bộ Kịch Bản Prompt AI Tự Động Tư Vấn & Nuôi Dưỡng Khách Hàng Sỉ",
      category: "Automation & AI",
      format: "PDF",
      size: "3.1 MB",
      description: "Quy trình thiết lập kịch bản Generative AI thông minh cho Chatbot của bạn, tự động chẩn đoán nhu cầu khách hàng và lưu lead vào Lark Suite.",
      icon: BookOpen
    },
    {
      id: "site-audit-checklist",
      title: "Bảng Kiểm Toán Kỹ Thuật (Site Audit Checklist) 55 Tiêu Chí Đánh Giá",
      category: "Kiểm Toán Số (Audit)",
      format: "XLSX",
      size: "750 KB",
      description: "Bảng kiểm soát lỗi kỹ thuật tự động đánh giá sức mạnh website của bạn. Phát hiện ngay các điểm mù đang ngăn cản từ khóa lọt TOP Google.",
      icon: ListChecks
    }
  ];

  const handleDownloadRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      alert("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }

    // Save lead to local storage
    const resourceLeads = JSON.parse(localStorage.getItem("resource_leads") || "[]");
    resourceLeads.push({
      email,
      resourceId: selectedResource?.id,
      resourceTitle: selectedResource?.title,
      date: new Date().toISOString()
    });
    localStorage.setItem("resource_leads", JSON.stringify(resourceLeads));

    // Trigger loading simulation
    setSuccess(false);
    setDownloadProgress(10);
    
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadProgress(null);
            setSuccess(true);
            setEmail("");
          }, 300);
          return 100;
        }
        return prev + 15;
      });
    }, 150);
  };

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">TÀI NGUYÊN MIỄN PHÍ</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Thư Viện Cẩm Nang <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Tự Học Số</span> Độc Bản
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Tôi biên soạn toàn bộ tài liệu từ các trải nghiệm thực chiến gỡ khó cho doanh nghiệp. Nhập email để tải xuống và ứng dụng lập tức cho doanh nghiệp của bạn.
          </p>
        </div>
      </section>

      {/* RESOURCE LIST SECTION */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((res) => {
              const IconComp = res.icon;
              return (
                <div 
                  key={res.id} 
                  className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 md:p-8 rounded-3xl flex flex-col justify-between hover:shadow-xl transition relative overflow-hidden group"
                >
                  <div className="space-y-4">
                    {/* Top status */}
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-orange-500 font-bold uppercase">{res.category}</span>
                      <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded font-bold">
                        {res.format} • {res.size}
                      </span>
                    </div>

                    <div className="flex gap-4">
                      {/* Icon container */}
                      <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                        <IconComp size={24} />
                      </div>
                      
                      {/* Title & Info */}
                      <div className="space-y-2">
                        <h3 className="font-extrabold text-sm md:text-base text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-orange-500 transition">
                          {res.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {res.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Trigger download button */}
                  <div className="pt-6 border-t border-slate-200/40 dark:border-slate-800/40 mt-6 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-mono">Bản quyền biên soạn bởi Nguyễn Minh</span>
                    <button 
                      onClick={() => {
                        setSelectedResource(res);
                        setSuccess(false);
                        setDownloadProgress(null);
                        setEmail("");
                      }}
                      className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md shadow-orange-500/10"
                    >
                      <Download size={14} />
                      Tải Xuống Miễn Phí
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESOURCE DOWNLOADING DIALOG MODAL */}
      <AnimatePresence>
        {selectedResource && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResource(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl text-slate-800 dark:text-slate-100"
            >
              
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] font-mono text-orange-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Download size={12} />
                    CHUYỂN TẢI THƯ VIỆN SỐ
                  </span>
                  <h3 className="font-bold text-sm md:text-base text-slate-900 dark:text-white mt-1 leading-snug">
                    Tải ngay: {selectedResource.title}
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedResource(null)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg transition text-slate-400"
                  title="Hủy bỏ"
                >
                  <XIcon />
                </button>
              </div>

              {/* Progress Bar simulation */}
              {downloadProgress !== null && (
                <div className="space-y-3 py-6 text-center">
                  <div className="w-full bg-slate-150 dark:bg-slate-850 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-orange-500 h-full transition-all duration-150 rounded-full"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 font-mono font-bold">Đang đóng gói và gửi liên kết tài liệu... {downloadProgress}%</p>
                </div>
              )}

              {/* Download Success */}
              {success && (
                <div className="space-y-4 py-6 text-center">
                  <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Gửi Liên Kết Thành Công!</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                    Minh đã kích hoạt gửi link tải file trực tiếp qua hòm thư điện tử. Hãy kiểm tra hộp thư đến (hoặc hòm thư Spam) sau 1-2 phút nhé!
                  </p>
                  
                  {/* Immediate Direct File Download link for awesome fully-functional feel */}
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Bắt đầu tải file xuống máy của bạn...");
                    }}
                    className="text-xs text-orange-500 font-mono font-bold flex items-center justify-center gap-1.5 hover:underline"
                  >
                    Bấm vào đây để tải file trực tiếp nếu chưa nhận được email
                    <ArrowRight size={14} />
                  </a>

                  <div className="pt-2">
                    <button 
                      onClick={() => setSelectedResource(null)}
                      className="w-full bg-slate-900 text-white font-bold text-xs py-3 rounded-xl"
                    >
                      Đóng cửa sổ
                    </button>
                  </div>
                </div>
              )}

              {/* Initial Form input */}
              {downloadProgress === null && !success && (
                <form onSubmit={handleDownloadRequest} className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Vui lòng cung cấp hòm thư email chính xác để Nguyễn Minh tự động kích hoạt chuyển tài liệu kèm bản đồ hành vi sỉ trực tiếp cho bạn.
                  </p>
                  
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Hòm thư Email nhận link tải *</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ví dụ: nambui@mybusiness.com" 
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-850 dark:text-white"
                    />
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button 
                      type="button"
                      onClick={() => setSelectedResource(null)}
                      className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs py-3 rounded-xl transition"
                    >
                      Hủy bỏ
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      Xác Nhận & Tải Xuống
                    </button>
                  </div>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Simple Helper XIcon Component
function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
