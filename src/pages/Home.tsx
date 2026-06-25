/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Globe, Search, Megaphone, Cpu, CheckCircle2, TrendingUp, AlertTriangle, Play, HelpCircle, Star, Sparkles } from "lucide-react";
import { STATS, CORE_SERVICES, PROJECTS, TESTIMONIALS, BLOG_ARTICLES } from "../data";
import DigitalAuditTool from "../components/DigitalAuditTool";

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Map icon strings to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe": return <Globe className="text-orange-500" size={24} />;
      case "Search": return <Search className="text-blue-500" size={24} />;
      case "Megaphone": return <Megaphone className="text-green-500" size={24} />;
      case "Cpu": return <Cpu className="text-purple-500" size={24} />;
      default: return <Globe className="text-orange-500" size={24} />;
    }
  };

  return (
    <div className="font-sans text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 border-b border-slate-100 dark:border-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-900/10 dark:border-white/10"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Giải Pháp Tài Sản Số Bền Vững 2026
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-5xl mx-auto leading-[1.1]"
          >
            Giúp Doanh Nghiệp Xây Dựng Hệ Thống <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-400 bg-clip-text text-transparent">Thu Hút Khách Hàng</span> Bền Vững
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            Một website chuyên nghiệp chuẩn SEO không phải là chi phí.<br />
            <span className="text-slate-900 dark:text-white font-semibold">Website là tài sản số tối thượng</span> hoạt động tự động mang khách hàng về cho bạn 24/7.
          </motion.p>

          {/* CTA buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button 
              onClick={() => {
                const el = document.getElementById("digital-audit-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition shadow-lg shadow-orange-500/20 text-sm tracking-wide uppercase active:scale-95 flex items-center justify-center gap-2"
            >
              Đánh Giá Số Miễn Phí
              <ArrowRight size={16} />
            </button>
            <Link 
              to="/projects"
              className="w-full sm:w-auto bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 font-bold px-8 py-4 rounded-xl transition text-sm tracking-wide uppercase text-center block active:scale-95"
            >
              Xem Dự Án Đã Làm
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-slate-950 text-white py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-3xl md:text-5xl font-mono font-extrabold text-orange-500 block">
                  {stat.value}
                </span>
                <span className="text-xs md:text-sm text-slate-400 font-sans tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RENTED LAND VS OWNED ASSET COMPARISON */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">CHIẾN LƯỢC SỐ TỐI THƯỢNG</span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
              Đất Đi Thuê (Social Media) vs Tài Sản Sở Hữu (Website)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Sự thật mất lòng: Kinh doanh hoàn toàn trên Facebook/TikTok mà không sở hữu một website riêng giống như việc bạn mở một nhà hàng cực kỳ sang trọng nhưng nằm trên đất tranh chấp của người khác.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Box 1 - Rented Land */}
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden group hover:border-red-500/20 transition">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-red-500/10 text-red-500 rounded-2xl">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Mạng Xã Hội (Facebook, TikTok...)</h3>
                  <span className="text-xs text-red-500 font-mono">Đất đi thuê - Rủi ro cao</span>
                </div>
              </div>

              <ul className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/5 text-red-500 flex items-center justify-center font-bold font-mono shrink-0">✗</span>
                  <span><strong>Không sở hữu dữ liệu khách hàng:</strong> Bạn chỉ có quyền nhắn tin trong nền tảng của họ. Nếu bị khóa page, bạn mất hoàn toàn kết nối.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/5 text-red-500 flex items-center justify-center font-bold font-mono shrink-0">✗</span>
                  <span><strong>Chi phí quảng cáo ngày càng tăng:</strong> Bạn phải liên tục trả tiền để tiếp cận lại cùng một tệp khách hàng cũ của mình.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-red-500/5 text-red-500 flex items-center justify-center font-bold font-mono shrink-0">✗</span>
                  <span><strong>Bị bão quét & Khóa tài khoản:</strong> Thuật toán thay đổi ngẫu nhiên có thể dập tắt dòng doanh thu của bạn chỉ sau một đêm.</span>
                </li>
              </ul>
            </div>

            {/* Box 2 - Owned Asset */}
            <div className="bg-slate-950 text-white border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden group hover:border-orange-500/30 transition">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-500/10 text-orange-500 rounded-2xl">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Hệ Thống Website & SEO</h3>
                  <span className="text-xs text-orange-400 font-mono">Tài sản sở hữu vĩnh viễn - Bền vững</span>
                </div>
              </div>

              <ul className="space-y-3.5 text-xs text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-400 flex items-center justify-center font-bold font-mono shrink-0">✓</span>
                  <span><strong>Sở hữu tệp dữ liệu khách hàng:</strong> Thu thập thông tin khách hàng trực tiếp, tích hợp CRM, tự do chăm sóc tự động hoàn toàn miễn phí.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-400 flex items-center justify-center font-bold font-mono shrink-0">✓</span>
                  <span><strong>Tạo dòng traffic tự nhiên (SEO):</strong> Top tìm kiếm Google đem lại lượng khách hàng chủ động tìm mua hoàn toàn miễn phí.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-400 flex items-center justify-center font-bold font-mono shrink-0">✓</span>
                  <span><strong>Tự làm chủ luật chơi kinh doanh:</strong> Không lo bị khóa, sập tài khoản. Doanh nghiệp làm chủ 100% nội dung, thiết kế và chính sách.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SERVICES HIGHLIGHTS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">DỊCH VỤ CỐT LÕI</span>
              <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
                Hệ Sinh Thái Giải Pháp Số Toàn Diện
              </h2>
            </div>
            <Link 
              to="/services" 
              className="text-xs font-bold text-orange-500 tracking-wider uppercase hover:text-orange-600 transition flex items-center gap-1.5 shrink-0"
            >
              Chi tiết các dịch vụ
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col space-y-4 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm shrink-0">
                  {getIcon(service.icon)}
                </div>
                <h3 className="font-bold text-base tracking-tight text-slate-900 dark:text-white leading-tight">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-grow">
                  {service.description}
                </p>
                <ul className="space-y-1 text-[10px] text-slate-400 font-mono">
                  {service.subservices.slice(0, 3).map((sub, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <span className="text-orange-500">•</span>
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIT TOOL EMBED */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DigitalAuditTool />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">DỰ ÁN TIÊU BIỂU</span>
              <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
                Thực Chiến Và Tạo Kết Quả Thực Tế
              </h2>
            </div>
            <Link 
              to="/projects" 
              className="text-xs font-bold text-orange-500 tracking-wider uppercase hover:text-orange-600 transition flex items-center gap-1.5 shrink-0"
            >
              Xem tất cả dự án
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((proj) => (
              <div 
                key={proj.id} 
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-850 overflow-hidden shadow-sm flex flex-col group hover:shadow-lg transition"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-mono font-bold rounded-full">
                    {proj.categoryLabel}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <span className="text-[10px] text-slate-400 font-mono uppercase">{proj.clientName}</span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight leading-tight group-hover:text-orange-500 transition">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-grow line-clamp-3">
                    {proj.description}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-900 flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-[10px] text-slate-500 dark:text-slate-400 rounded-md font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <section className="py-20 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">ĐÁNH GIÁ TỪ DOANH NGHIỆP</span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
              Khách Hàng Nói Gì Về Nguyễn Minh?
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 md:p-12 relative">
              <div className="absolute top-8 right-8 text-orange-500/10 text-7xl font-serif">“</div>
              
              <div className="space-y-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>
                
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{TESTIMONIALS[activeTestimonial].content}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <img 
                    src={TESTIMONIALS[activeTestimonial].avatar} 
                    alt={TESTIMONIALS[activeTestimonial].name} 
                    className="w-12 h-12 rounded-full border border-slate-200 object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{TESTIMONIALS[activeTestimonial].name}</h4>
                    <p className="text-xs text-slate-400 font-mono">{TESTIMONIALS[activeTestimonial].role}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Slider navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition ${
                    activeTestimonial === idx ? "bg-orange-500 w-6" : "bg-slate-200 dark:bg-slate-800"
                  }`}
                  title={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RECENT ARTICLES */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">GÓC CHIA SẺ KIẾN THỨC</span>
              <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
                Cẩm Nang Số Mới Nhất
              </h2>
            </div>
            <Link 
              to="/blog" 
              className="text-xs font-bold text-orange-500 tracking-wider uppercase hover:text-orange-600 transition flex items-center gap-1.5 shrink-0"
            >
              Vào tủ sách kiến thức
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_ARTICLES.slice(0, 3).map((blog) => (
              <div 
                key={blog.id} 
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-850 overflow-hidden shadow-sm flex flex-col group hover:shadow-lg transition"
              >
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-mono font-bold rounded-full">
                    {blog.categoryLabel}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <div className="flex gap-3 text-[10px] text-slate-400 font-mono">
                    <span>{blog.publishedAt}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-orange-500 transition line-clamp-2">
                    <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-grow line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <img src={blog.author.avatar} alt={blog.author.name} className="w-6 h-6 rounded-full object-cover" />
                      <span className="font-semibold text-[10px]">{blog.author.name}</span>
                    </div>
                    <Link to={`/blog/${blog.slug}`} className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-0.5 font-mono">
                      ĐỌC TIẾP
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 via-transparent to-blue-500/5 -z-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <span className="px-4 py-1.5 rounded-full text-xs font-mono bg-orange-500/15 text-orange-400 border border-orange-500/20 inline-block">
            ĐỒNG HÀNH TRỰC TIẾP CÙNG NGUYỄN MINH
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight">
            Sẵn Sàng Sở Hữu Hệ Thống Tài Sản Số Chuẩn Mực?
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Ngừng đốt tiền vô ích vào các hoạt động quảng cáo chộp giật. Hãy thiết lập một nền móng vững chắc giúp doanh nghiệp của bạn sở hữu nguồn khách hàng ổn định, bền bỉ ngay hôm nay.
          </p>

          <div className="flex justify-center pt-2">
            <Link 
              to="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs md:text-sm px-8 py-4 rounded-xl transition shadow-lg shadow-orange-500/20 tracking-wider uppercase"
            >
              Đăng Ký Tư Vấn 1-1 Miễn Phí
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
