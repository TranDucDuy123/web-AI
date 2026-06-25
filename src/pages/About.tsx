/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Award, Target, Eye, ShieldCheck, Milestone, FileCheck2, Lightbulb, Check } from "lucide-react";
import { CAREER_TIMELINE, SKILLS_LIST, BRAND_NAME, BRAND_TITLE } from "../data";

export default function About() {
  const achievements = [
    { number: "120+", text: "Dự án Website & SEO bàn giao thành công" },
    { number: "80%", text: "Khách hàng giảm phụ thuộc hoàn toàn vào quảng cáo Facebook" },
    { number: "50M+", text: "Tổng lượng Traffic tiếp cận từ các chiến dịch SEO" },
    { number: "15+", text: "Báo cáo phân tích chuyên sâu được xuất bản" }
  ];

  const certificates = [
    { title: "Google Digital Marketing & E-commerce Professional Certificate", issuer: "Google Career Certificates", year: "2022" },
    { title: "Advanced Google Search Console Specialist Certification", issuer: "Google Academy", year: "2023" },
    { title: "HubSpot Inbound Marketing & CRM Automation Certified", issuer: "HubSpot Academy", year: "2023" },
    { title: "Semrush Technical SEO & Site Audit Master", issuer: "Semrush Academy", year: "2024" }
  ];

  const values = [
    { title: "Chân Thực (Authenticity)", desc: "Không vẽ vời dịch vụ đắt đỏ không cần thiết. Đặt lợi ích thực tế của khách hàng lên hàng đầu." },
    { title: "Đo Lường Được (Measurability)", desc: "Mọi hoạt động chuyển đổi số đều phải được đo lường bằng con số thực tế thông qua báo cáo số liệu chính xác." },
    { title: "Bền Vững (Sustainability)", desc: "Xây dựng các phễu nội dung chuẩn mực mang lại lợi ích lũy tiến, trường tồn cùng thời gian thay vì giải pháp ngắn hạn." }
  ];

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* BIO HERO SECTION */}
      <section className="py-16 md:py-24 border-b border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col - Profile Picture */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-blue-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-35 transition duration-500" />
                <div className="relative w-72 h-96 md:w-80 md:h-[420px] bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600" 
                    alt="Nguyễn Minh Portrait" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6">
                    <span className="text-xs font-mono text-orange-400 font-bold uppercase tracking-wider">{BRAND_TITLE}</span>
                    <h2 className="text-xl font-bold text-white mt-1">Nguyễn Minh</h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col - Story */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">CÂU CHUYỆN SỰ NGHIỆP</span>
              <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                Kiến Tạo Giải Pháp Để Doanh Nghiệp Tự Chủ Trên Không Gian Số
              </h1>
              
              <div className="space-y-4 text-sm md:text-base leading-relaxed text-slate-500 dark:text-slate-400">
                <p>
                  Xin chào, tôi là <strong>Nguyễn Minh</strong>. Trong suốt 8 năm đồng hành cùng nhiều doanh nghiệp từ quy mô cửa hàng địa phương đến các SME lớn, tôi nhận thấy một lỗ hổng cực kỳ phổ biến: <strong>Sự phụ thuộc tuyệt đối vào Facebook Ads và thuê nền tảng mạng xã hội</strong>.
                </p>
                <p>
                  Khi tài khoản quảng cáo bị bão quét, hoặc chi phí cho mỗi Messenger Ads tăng vọt, doanh nghiệp lập tức rơi vào khủng hoảng đình trệ. Tôi nhận ra sứ mệnh của mình không đơn giản chỉ là giúp khách hàng có một trang web "để làm kiểng", mà là giúp họ <strong>sở hữu một tài sản kinh doanh số thực sự</strong> có khả năng thu hút và nuôi dưỡng khách hàng một cách tự động, bền bỉ.
                </p>
                <p>
                  Tại <strong>Nguyen Minh Digital Asset Consulting</strong>, tôi kết hợp giữa thiết kế trải nghiệm người dùng tinh giản (Bento UI), cấu trúc kỹ thuật chuẩn SEO Onpage và các phễu tự động hóa quy trình (Automation/AI) để đưa website trở thành trung tâm thu hút dòng chảy khách hàng của doanh nghiệp bạn.
                </p>
              </div>

              {/* STATS BENTO INSIDE ABOUT */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
                {achievements.map((item, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-3 rounded-2xl">
                    <span className="text-lg md:text-2xl font-bold text-orange-500 block">{item.number}</span>
                    <span className="text-[9px] text-slate-400 leading-tight block mt-0.5">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION, VISION & VALUES */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sứ mệnh */}
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 space-y-4 relative overflow-hidden">
              <div className="p-3 bg-orange-500/10 text-orange-500 rounded-2xl w-fit">
                <Target size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Sứ Mệnh Của Tôi</h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Giúp 1,000 doanh nghiệp vừa và nhỏ Việt Nam xây dựng thành công nền tảng tài sản số cốt lõi, thoát khỏi sự phụ thuộc độc hại vào quảng cáo chộp giật, hướng đến mô hình tăng trưởng ổn định và tự chủ.
              </p>
            </div>

            {/* Tầm nhìn */}
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 space-y-4 relative overflow-hidden">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl w-fit">
                <Eye size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Tầm Nhìn 2030</h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Trở thành chuyên gia tư vấn chuyển đổi số cá nhân uy tín hàng đầu, tiên phong trong việc tích hợp công nghệ AI tối tân kết hợp chiến lược SEO Onpage chuyên sâu cho các sản phẩm thương mại điện tử đặc thù.
              </p>
            </div>

            {/* Triết lý làm việc */}
            <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800 space-y-4 relative overflow-hidden">
              <div className="p-3 bg-green-500/10 text-green-500 rounded-2xl w-fit">
                <Lightbulb size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Triết Lý Cố Vấn</h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Mọi website được thiết kế ra phải đóng vai trò là một người bán hàng thầm lặng làm việc không ngừng nghỉ. Công nghệ phức tạp phải luôn được chuyển thể thành các quy trình quản lý tinh giản nhất.
              </p>
            </div>
          </div>

          {/* Core Values Detail */}
          <div className="space-y-6 pt-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center">Giá Trị Cốt Lõi Đồng Hành</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((val, idx) => (
                <div key={idx} className="p-6 bg-slate-50/50 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-850 rounded-2xl">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                    <Check size={16} className="text-orange-500" />
                    {val.title}
                  </h4>
                  <p className="text-xs text-slate-450 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE COMPONENT */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-850">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">LỘ TRÌNH PHÁT TRIỂN</span>
            <h2 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">Hành Trình Sự Nghiệp</h2>
          </div>

          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-10 py-4">
            {CAREER_TIMELINE.map((evt, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                
                {/* Year tag for wider screens */}
                <div className="hidden md:block absolute -left-32 top-1 w-24 text-right font-mono font-bold text-sm text-orange-500">
                  {evt.year}
                </div>

                {/* Dot */}
                <span className="absolute -left-2 top-2 w-4 h-4 bg-orange-500 rounded-full border-4 border-slate-50 dark:border-slate-900 group-hover:scale-125 transition" />

                {/* Event content */}
                <div className="space-y-1.5">
                  {/* Year tag for mobile */}
                  <div className="block md:hidden font-mono font-bold text-xs text-orange-500 mb-1">
                    {evt.year}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base tracking-tight leading-none">{evt.title}</h4>
                  <p className="text-xs font-semibold text-slate-400 font-mono">{evt.subtitle}</p>
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-2xl">{evt.description}</p>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION (Progress Bars) */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block font-sans">NĂNG LỰC CHUYÊN MÔN</span>
            <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
              Đảm Bảo Tiêu Chuẩn Kỹ Thuật & Chiến Lược Độc Bản
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Nguyen Minh trực tiếp tham gia lập trình và tối ưu hóa on-page cho từng dự án, không bàn giao qua bên thứ 3 trung gian. Sự thấu hiểu trọn vẹn cả khía cạnh Marketing và Công nghệ giúp tôi thiết lập các hệ thống số hóa vận hành chặt chẽ nhất.
            </p>
          </div>

          <div className="space-y-5 bg-slate-50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-900 p-6 md:p-8 rounded-3xl">
            {SKILLS_LIST.map((skill, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-900 dark:text-white">{skill.name}</span>
                  <span className="text-orange-500 font-mono">{skill.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">CHỨNG CHỈ QUỐC TẾ</span>
            <h2 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">Được Bảo Chứng Bởi Các Tổ Chức Uy Tín</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((cert, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex items-start gap-4">
                <div className="p-3 bg-orange-500/10 text-orange-500 rounded-xl">
                  <FileCheck2 size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm md:text-base text-slate-900 dark:text-white tracking-tight leading-snug">{cert.title}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-1">{cert.issuer} • {cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
