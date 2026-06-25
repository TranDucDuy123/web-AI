/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, ShieldCheck, Check, Sparkles } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    websiteUrl: "",
    service: "website",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Vui lòng nhập tên và số điện thoại liên hệ.");
      return;
    }

    // Save to local storage for persistent lead capture simulation
    const contacts = JSON.parse(localStorage.getItem("contact_submissions") || "[]");
    contacts.push({
      ...formData,
      date: new Date().toISOString()
    });
    localStorage.setItem("contact_submissions", JSON.stringify(contacts));

    setSubmitted(true);
    setFormData({
      name: "",
      phone: "",
      email: "",
      websiteUrl: "",
      service: "website",
      message: ""
    });
  };

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HEADER HERO */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">LIÊN HỆ ĐỒNG HÀNH</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Cùng Nguyễn Minh <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Thiết Lập Bản Vẽ</span> Tài Sản Số
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Đặt lịch khảo sát chuyên sâu 1-1 miễn phí để bóc tách điểm nghẽn bán hàng và xây dựng sơ đồ hệ thống thu hút khách hàng độc bản cho bạn.
          </p>
        </div>
      </section>

      {/* CONTACT FORM AND DETAILS COLUMN SPLIT */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Col - Info details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">KÊNH KẾT NỐI NHANH</span>
                <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
                  Tôi Luôn Sẵn Sàng Lắng Nghe Bài Toán Của Bạn
                </h2>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Đừng ngần ngại trao đổi, ngay cả khi bạn mới chỉ nhen nhóm ý tưởng hoặc chưa hề biết kỹ thuật. Tôi cam kết tư vấn bằng ngôn ngữ bình dân, thấu hiểu thực tế kinh doanh nhất.
                </p>
              </div>

              {/* Direct channels */}
              <div className="space-y-4">
                <div className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs font-mono text-slate-400 uppercase">Trụ sở làm việc</h4>
                    <p className="text-xs md:text-sm text-slate-900 dark:text-white font-semibold">Quận 1, Thành phố Hồ Chí Minh, Việt Nam</p>
                  </div>
                </div>

                <div className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                    <Phone size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs font-mono text-slate-400 uppercase">Hotline điện thoại / Zalo</h4>
                    <p className="text-xs md:text-sm text-slate-900 dark:text-white font-semibold">
                      <a href="tel:0901234567" className="hover:text-orange-500 transition">090.123.4567</a>
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                    <Mail size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-xs font-mono text-slate-400 uppercase">Hòm thư điện tử</h4>
                    <p className="text-xs md:text-sm text-slate-900 dark:text-white font-semibold">
                      <a href="mailto:contact@nguyenminh.vn" className="hover:text-orange-500 transition">contact@nguyenminh.vn</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Secure statement */}
              <div className="bg-orange-500/5 border border-orange-500/10 p-5 rounded-2xl flex gap-3 text-xs text-orange-500 leading-relaxed">
                <ShieldCheck size={20} className="shrink-0 mt-0.5" />
                <span><strong>Cam kết bảo mật thông tin tuyệt đối:</strong> Mọi thông tin dự án, số liệu kinh doanh hiện tại và tệp khách hàng của bạn đều được bảo mật chặt chẽ dưới điều khoản NDA ký kết chính thức.</span>
              </div>
            </div>

            {/* Right Col - Contact form */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl" />
              
              {submitted ? (
                <div className="space-y-4 py-12 text-center">
                  <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
                    <Check size={28} />
                  </div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-lg tracking-tight">Cảm Ơn Bạn Đã Gửi Liên Hệ!</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                    Nguyễn Minh đã ghi nhận phiếu yêu cầu tư vấn chiến lược của doanh nghiệp bạn. Tôi sẽ trực tiếp rà soát và gọi điện liên hệ trao đổi phương án sơ khởi trong vòng tối đa 2 giờ làm việc sắp tới.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs px-6 py-3 rounded-xl transition"
                  >
                    Gửi yêu cầu mới
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Họ và Tên của bạn *</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ví dụ: Anh Hoàng" 
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Số điện thoại / Zalo liên hệ *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Ví dụ: 0987654321" 
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Địa chỉ Email của bạn</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Ví dụ: hoangbui@myfirm.vn" 
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Đường dẫn Website hiện tại (Nếu có)</label>
                      <input 
                        type="url" 
                        name="websiteUrl"
                        value={formData.websiteUrl}
                        onChange={handleChange}
                        placeholder="Ví dụ: https://myfirm.vn" 
                        className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Dịch vụ bạn đang quan tâm nhất *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
                    >
                      <option value="website">Thiết Kế Website & Landing Page Chuẩn SEO</option>
                      <option value="seo">SEO Thống Trị Từ Khóa Ngành (Traffic Mua Hàng)</option>
                      <option value="marketing">Digital Marketing Đa Kênh Hướng Phễu Website</option>
                      <option value="automation">Tự Động Hóa Vận Hành Doanh Nghiệp & Trợ Lý AI</option>
                      <option value="diagnose">Yêu cầu Chẩn đoán Sức khỏe Số toàn bộ hệ thống</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">Mô tả sơ qua về bài toán hiện tại của doanh nghiệp</label>
                    <textarea 
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ví dụ: Chúng tôi đang phụ thuộc 100% vào Facebook Ads, chi phí quá cao và hay bị khóa tài khoản quảng cáo. Cần xây dựng web nội thất và kéo SEO." 
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 uppercase tracking-wide"
                    >
                      Gửi yêu cầu đăng ký tư vấn
                      <Send size={14} />
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
