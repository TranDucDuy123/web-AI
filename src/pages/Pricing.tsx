/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Check, HelpCircle, ChevronDown, ChevronUp, Star, PhoneCall, Calendar, AlertCircle } from "lucide-react";
import { SERVICE_PACKAGES, FAQS } from "../data";

export default function Pricing() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  
  // Booking Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    note: ""
  });
  const [booked, setBooked] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Vui lòng cung cấp đầy đủ tên và số điện thoại liên hệ.");
      return;
    }
    
    // Save to local storage for persistence simulation
    const bookings = JSON.parse(localStorage.getItem("consultation_bookings") || "[]");
    bookings.push({
      ...formData,
      package: selectedPackage,
      date: new Date().toISOString()
    });
    localStorage.setItem("consultation_bookings", JSON.stringify(bookings));

    setBooked(true);
    setFormData({ name: "", phone: "", email: "", note: "" });
  };

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HEADER HERO */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">BẢNG GIÁ ĐẦU TƯ</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Giải Pháp Đột Phá Doanh Số Với <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Chi Phí Tối Ưu</span>
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Không phí ẩn. Bàn giao 100% mã nguồn chính chủ. Đảm bảo đúng cam kết chất lượng theo tiêu chuẩn cao cấp nhất.
          </p>
        </div>
      </section>

      {/* PRICING CARDS SECTION */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICE_PACKAGES.map((pkg) => (
              <div 
                key={pkg.id}
                className={`bg-slate-50 dark:bg-slate-900 border rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden transition hover:shadow-xl ${
                  pkg.isPopular 
                    ? "border-orange-500/50 dark:border-orange-500 ring-1 ring-orange-500/10 shadow-lg scale-105" 
                    : "border-slate-200/60 dark:border-slate-850"
                }`}
              >
                {pkg.isPopular && (
                  <span className="absolute top-4 right-4 bg-orange-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Phổ Biến Nhất
                  </span>
                )}

                {/* Info block */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-orange-500 font-bold uppercase">{pkg.tag}</span>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">{pkg.name}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{pkg.description}</p>
                  
                  {/* Price display */}
                  <div className="pt-2">
                    <span className="text-2xl md:text-3xl font-mono font-bold text-slate-900 dark:text-white">{pkg.price}</span>
                    <span className="text-xs text-slate-400 font-mono"> VND / {pkg.period}</span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 pt-4 border-t border-slate-200/60 dark:border-slate-800">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check size={14} className="text-orange-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Order Button */}
                <div className="pt-8">
                  <button 
                    onClick={() => {
                      setSelectedPackage(pkg.name);
                      setBooked(false);
                    }}
                    className={`w-full text-center py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                      pkg.isPopular 
                        ? "bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/15" 
                        : "bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-900 dark:hover:bg-slate-100"
                    }`}
                  >
                    Chọn Gói Tư Vấn
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">GIẢI ĐÁP THẮC MẮC</span>
            <h2 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">Câu Hỏi Thường Gặp (FAQs)</h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-850 overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-xs md:text-sm font-bold text-slate-900 dark:text-white transition hover:bg-slate-50/50 dark:hover:bg-slate-900"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[10px] text-orange-500 font-mono font-bold">[{faq.category}]</span>
                    {faq.question}
                  </span>
                  {expandedFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                <AnimatePresence>
                  {expandedFaq === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 border-t border-slate-100 dark:border-slate-900 text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-950/20">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* BOOKING MODAL FOR SELECTED PACKAGE */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Form card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl text-slate-800 dark:text-slate-100"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-orange-500">
                    <Star size={14} />
                    <span>BƯỚC ĐẦU TIÊN CỦA DOANH NGHIỆP</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white mt-1">Đăng Ký Tư Vấn Gói</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Gói lựa chọn: <span className="text-orange-500 font-bold">{selectedPackage}</span></p>
                </div>
                <button 
                  onClick={() => setSelectedPackage(null)}
                  className="p-1 hover:bg-slate-150 dark:hover:bg-slate-900 rounded-lg transition"
                >
                  <ChevronDown size={20} />
                </button>
              </div>

              {/* Form body */}
              {booked ? (
                <div className="space-y-4 py-6 text-center">
                  <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Gửi Yêu Cầu Thành Công!</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                    Nguyễn Minh đã tiếp nhận yêu cầu. Tôi sẽ trực tiếp liên hệ lại với anh/chị qua số điện thoại cung cấp trong vòng 2 giờ làm việc. Xin cảm ơn!
                  </p>
                  <button 
                    onClick={() => setSelectedPackage(null)}
                    className="w-full bg-slate-900 text-white font-bold text-xs py-3 rounded-xl"
                  >
                    Đóng cửa sổ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Tên liên hệ của bạn *</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: Anh Bảo" 
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Số điện thoại / Zalo *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: 0901234567" 
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Địa chỉ Email (Nếu có)</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: contact@mybusiness.com" 
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Yêu cầu cụ thể của doanh nghiệp</label>
                    <textarea 
                      name="note"
                      rows={3}
                      value={formData.note}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: Cần thiết kế web nội thất cao cấp và SEO từ khóa sỉ." 
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setSelectedPackage(null)}
                      className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold text-xs py-3 rounded-xl transition"
                    >
                      Bỏ Qua
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs py-3 rounded-xl transition"
                    >
                      Xác Nhận Đăng Ký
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
