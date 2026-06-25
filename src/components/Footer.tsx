/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, Globe, Mail, Phone, MapPin, Linkedin, Facebook, Youtube, ShieldCheck, Check } from "lucide-react";
import { BRAND_NAME, BRAND_TITLE } from "../data";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      alert("Vui lòng nhập email hợp lệ.");
      return;
    }
    // Simulate real database storage of subscriber
    const subscribers = JSON.parse(localStorage.getItem("newsletter_subscribers") || "[]");
    subscribers.push({ email, date: new Date().toISOString() });
    localStorage.setItem("newsletter_subscribers", JSON.stringify(subscribers));
    
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8 font-sans" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* UPPER FOOTER - Philosophy and Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-12 border-b border-slate-900">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-white tracking-tight">Tầm Nhìn Tài Sản Số Doanh Nghiệp</h3>
            <p className="text-sm text-slate-400 max-w-3xl leading-relaxed">
              "Website là tài sản số cốt lõi mà doanh nghiệp toàn quyền sở hữu vĩnh viễn. Facebook, TikTok, Google, YouTube hay các nền tảng AI là các dòng kênh thuê ngắn hạn có nhiệm vụ dẫn dắt lưu lượng truy cập (Traffic) trở lại tài sản cốt lõi này. Doanh nghiệp phụ thuộc hoàn toàn vào mạng xã hội chính là đang xây dựng sự nghiệp trên đất đi thuê."
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-mono">Nhận Cẩm Nang Số Định Kỳ</h4>
            <p className="text-xs text-slate-500">Nhận các phân tích thực tế sâu sắc về SEO, Thiết kế Web và Ứng dụng AI trực tiếp vào hộp thư.</p>
            
            {subscribed ? (
              <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl flex items-center gap-3 text-orange-400 text-xs">
                <Check size={18} className="shrink-0" />
                <span>Cảm ơn bạn! Minh đã gửi email chào mừng kèm tài liệu quà tặng cho bạn.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Địa chỉ email của bạn..."
                  required
                  className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500 flex-grow placeholder:text-slate-600"
                />
                <button 
                  type="submit" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center justify-center"
                >
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* MID FOOTER - Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-slate-900">
          {/* Col 1 - Personal brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
                NM
              </div>
              <span className="font-bold text-white uppercase tracking-tight">{BRAND_NAME}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Chuyên gia tư vấn chiến lược xây dựng tài sản số, thiết kế website cao cấpchuẩn SEO và chuyển đổi số vận hành cho các doanh nghiệp SME tại Việt Nam.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-white hover:bg-slate-850 transition">
                <Facebook size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-white hover:bg-slate-850 transition">
                <Linkedin size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 rounded-lg hover:text-white hover:bg-slate-850 transition">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Col 2 - Quick links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Đường Dẫn Chính</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-white transition">Về Nguyễn Minh</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Hệ Thống Dịch Vụ</Link></li>
              <li><Link to="/projects" className="hover:text-white transition">Dự Án Đã Thực Hiện</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition">Case Studies Thực Tế</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Cẩm Nang Kiến Thức</Link></li>
              <li><Link to="/resources" className="hover:text-white transition">Tài Nguyên Tải Miễn Phí</Link></li>
            </ul>
          </div>

          {/* Col 3 - Services summary */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Dịch Vụ Tư Vấn</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/services" className="hover:text-white transition">Thiết kế Landing Page Phễu</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Thiết kế Website Doanh Nghiệp</Link></li>
              <li><Link to="/services" className="hover:text-white transition">SEO Thống Trị Từ Khóa Ngành</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Tối ưu Google Maps Local SEO</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Tích hợp Chatbot AI Vận Hành</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition">Báo Giá Các Gói Trọn Gói</Link></li>
            </ul>
          </div>

          {/* Col 4 - Contact details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Thông Tin Liên Hệ</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-orange-500 shrink-0 mt-0.5" />
                <span>Quận 1, Thành phố Hồ Chí Minh, Việt Nam</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-orange-500 shrink-0" />
                <a href="tel:0901234567" className="hover:text-white transition">090.123.4567</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-orange-500 shrink-0" />
                <a href="mailto:contact@nguyenminh.vn" className="hover:text-white transition">contact@nguyenminh.vn</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe size={16} className="text-orange-500 shrink-0" />
                <a href="https://nguyenminh.vn" className="hover:text-white transition">www.nguyenminh.vn</a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM FOOTER - Legal & Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-green-500" />
            <span>© 2026 {BRAND_NAME}. Bảo lưu mọi quyền thương hiệu.</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400 transition">Chính sách bảo mật</a>
            <a href="#" className="hover:text-slate-400 transition">Điều khoản sử dụng</a>
            <a href="#" className="hover:text-slate-400 transition">Sơ đồ Website (Sitemap)</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
