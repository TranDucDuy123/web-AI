/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Globe, Search, Megaphone, Cpu, ChevronRight, CheckCircle2, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"web" | "seo" | "marketing" | "transform">("web");

  const webServices = [
    { name: "Thiết Kế Landing Page", desc: "Tập trung tối đa vào tối ưu hóa tỷ lệ chuyển đổi (CR) của 1 sản phẩm/dịch vụ cụ thể để phục vụ chạy quảng cáo." },
    { name: "Website Doanh Nghiệp (Corporate)", desc: "Xây dựng hình ảnh thương hiệu số đẳng cấp, giới thiệu năng lực hoạt động, lịch sử, nhân sự và văn hóa chuyên nghiệp." },
    { name: "Trang Thương Mại Điện Tử (Ecommerce)", desc: "Giỏ hàng mượt mà, bộ lọc sản phẩm thông minh, kết nối các đơn vị vận chuyển & thanh toán tự động tiện lợi." },
    { name: "Ứng dụng Web Tùy biến (Custom App)", desc: "Các nền tảng quản lý nội bộ, cổng tương tác khách hàng hoặc phần mềm chạy trên trình duyệt theo yêu cầu riêng." },
    { name: "Bảo Trì & Tối Ưu Tốc Độ", desc: "Kiểm tra định kỳ, vá lỗi bảo mật, nâng cấp hosting và tối ưu ảnh để đảm bảo tốc độ tải trang dưới 1.5s." }
  ];

  const seoServices = [
    { name: "SEO Kỹ Thuật (Technical SEO)", desc: "Tối ưu hóa sơ đồ trang web, robots.txt, tốc độ tải, sitemap, thẻ canonical và dữ liệu cấu trúc Schema Markup." },
    { name: "SEO Bản Đồ Địa Phương (Local SEO)", desc: "Thống trị tìm kiếm theo khu vực địa lý lân cận, tối ưu hóa Google Business Profile thu hút khách tự nhiên." },
    { name: "Sáng Tạo Nội Dung Chuẩn SEO", desc: "Nghiên cứu nhu cầu và nỗi đau thực tế của khách hàng để xuất bản các bài viết giải pháp chuyên sâu, giá trị cao." },
    { name: "Kiểm Toán & Rà Soát Website (SEO Audit)", desc: "Phát hiện mọi nút thắt ngăn cản website của bạn xếp hạng cao trên kết quả tìm kiếm của Google." },
    { name: "Chiến Lược Từ Khóa Chuyển Đổi", desc: "Không chạy theo từ khóa ảo nhiều traffic mà không mua hàng. Tập trung 100% vào từ khóa hành vi mua sắm thực." }
  ];

  const marketingServices = [
    { name: "Quảng Cáo Google Ads", desc: "Thiết lập các chiến dịch quảng cáo tìm kiếm (Search Ads) nhắm trúng đối tượng đang chủ động tìm mua dịch vụ của bạn." },
    { name: "Quảng Cáo Mạng Xã Hội (Facebook, TikTok)", desc: "Sáng tạo nội dung thu hút, kịch bản video ngắn và tối ưu hóa ngân sách tiếp cận rộng rãi tệp khách hàng tiềm năng." },
    { name: "Phễu Thu Thập Lead Tự Động", desc: "Thiết kế mồi thu hút (Lead Magnet), landing page đăng ký và quy trình chuyển giao dữ liệu lead tức thì cho đội ngũ Sales." },
    { name: "Content Marketing Đa Kênh", desc: "Xây dựng kế hoạch nội dung giáo dục thị trường đồng bộ trên Website, Fanpage, Youtube và TikTok." },
    { name: "Tư Vấn Chiến Lược Tiếp Thị", desc: "Vẽ chân dung khách hàng mục tiêu, lập kế hoạch ngân sách và đo lường phân bổ hiệu quả ROI đa kênh." }
  ];

  const transformServices = [
    { name: "Tư Vấn & Triển Khai CRM/ERP", desc: "Số hóa dữ liệu khách hàng tập trung (HubSpot, Lark Suite, Zoho), loại bỏ hoàn toàn việc quản lý khách thủ công bằng Excel." },
    { name: "Tự Động Hóa Quy Trình (Workflow)", desc: "Kết nối các ứng dụng thông qua Zapier/Make. Tự động gửi email cảm ơn, thông báo đơn hàng mới, gửi lead trực tiếp vào nhóm chat." },
    { name: "Tích Hợp Trợ Lý Ảo AI", desc: "Xây dựng chatbot thông minh ứng dụng Generative AI tự động tư vấn, lấy thông tin khách hàng trên website và Messenger 24/7." },
    { name: "Quản Trị Hệ Thống Dữ Liệu", desc: "Lập các dashboard báo cáo trực quan về hiệu quả kinh doanh, giúp ban giám đốc ra quyết định dựa trên dữ liệu thực tế." }
  ];

  const steps = [
    { title: "Khảo Sát & Phân Tích", desc: "Nghiên cứu sản phẩm, tìm kiếm nỗi đau khách hàng và phân tích đối thủ cạnh tranh trên Google." },
    { title: "Hoạch Định Chiến Lược", desc: "Thiết lập bản vẽ cấu trúc website, lựa chọn bộ từ khóa SEO cốt lõi và kịch bản phễu chuyển đổi." },
    { title: "Triển Khai & Lập Trình", desc: "Trực tiếp lập trình tối ưu hóa tốc độ tải trang, viết nội dung chuẩn mực, thiết lập các bộ theo dõi đo lường." },
    { title: "Đo Lường & Cải Tiến", desc: "Theo dõi hành vi thực tế của người dùng trên web, tối ưu hóa tỷ lệ chuyển đổi, nâng cấp thứ hạng SEO liên tục." }
  ];

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HEADER HERO */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">HỆ THỐNG DỊCH VỤ</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Chuyển Hóa Kênh Truyền Thông Trở Thành <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Tài Sản Số Sinh Lời</span> Bền Vững
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Mọi giải pháp đều được thiết kế dựa trên triết lý lấy Website làm hạt nhân trung tâm kết nối chặt chẽ phễu khách hàng.
          </p>
        </div>
      </section>

      {/* DETAILED SERVICES TAB PILLARS */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Tabs header */}
          <div className="flex flex-wrap gap-2 justify-center border-b border-slate-100 dark:border-slate-900 pb-4">
            <button 
              onClick={() => setActiveTab("web")}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 ${
                activeTab === "web" 
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/10" 
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              <Globe size={16} />
              Website Development
            </button>
            <button 
              onClick={() => setActiveTab("seo")}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 ${
                activeTab === "seo" 
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/10" 
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              <Search size={16} />
              SEO Services
            </button>
            <button 
              onClick={() => setActiveTab("marketing")}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 ${
                activeTab === "marketing" 
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/10" 
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              <Megaphone size={16} />
              Digital Marketing
            </button>
            <button 
              onClick={() => setActiveTab("transform")}
              className={`px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 ${
                activeTab === "transform" 
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/10" 
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              <Cpu size={16} />
              Chuyển Đổi Số & AI
            </button>
          </div>

          {/* Active Tab Content */}
          <div className="pt-4">
            {activeTab === "web" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-2xl w-fit">
                    <Globe size={32} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                    Phát Triển Website Thương Hiệu Chuẩn SEO
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Website là ngôi nhà thuộc quyền sở hữu vĩnh viễn của bạn trên Internet. Tôi tập trung lập trình các giải pháp web có tốc độ tải trang cực đỉnh, giao diện Bento tinh giản giúp tăng uy tín thương hiệu gấp nhiều lần trong mắt đối tác và khách hàng sỉ.
                  </p>
                  <div className="flex flex-col gap-3 text-xs">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Code tay chuẩn tối ưu bằng React / Vite tốc độ cao</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-orange-500" />
                      <span>Chuẩn SEO Onpage 100% giúp Google dễ index</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {webServices.map((srv, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">{srv.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "seo" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl w-fit">
                    <Search size={32} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                    Chiến Lược SEO Tổng Thể Thống Trị Từ Khóa Ngành
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Đưa website tiếp cận hàng vạn người dùng có nhu cầu thực tế mỗi ngày từ Google Search mà không cần đốt tiền cho quảng cáo. SEO tạo nên dòng traffic trường tồn, liên tục gia tăng giá trị tài sản số của bạn theo thời gian.
                  </p>
                  <div className="flex flex-col gap-3 text-xs">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-blue-500" />
                      <span>Đánh trúng từ khóa hành vi chuyển đổi cao</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-blue-500" />
                      <span>Chuẩn hóa Schema Markup phục vụ tìm kiếm AI (AIO)</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {seoServices.map((srv, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-blue-500/10 text-blue-500 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">{srv.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "marketing" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-3 bg-green-500/10 text-green-500 rounded-2xl w-fit">
                    <Megaphone size={32} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                    Digital Marketing Đồng Bộ Đa Kênh
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Không quảng cáo lan man. Tôi thiết lập các phễu quảng cáo thông minh dẫn dắt dòng traffic từ Facebook, TikTok, Google Search hướng thẳng về Website doanh nghiệp để chuyển đổi thành thông tin đăng ký hoặc đơn hàng thực tế.
                  </p>
                  <div className="flex flex-col gap-3 text-xs">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-green-500" />
                      <span>Cài đặt hệ thống Pixel bám đuôi (Retargeting) chuẩn xác</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-green-500" />
                      <span>Xây dựng kịch bản phễu nội dung nuôi dưỡng dài hạn</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {marketingServices.map((srv, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-green-500/10 text-green-500 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">{srv.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "transform" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <div className="p-3 bg-purple-500/10 text-purple-500 rounded-2xl w-fit">
                    <Cpu size={32} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                    Tự Động Hóa Vận Hành & Tích Hợp AI
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    Sử dụng công nghệ để giải phóng sức lao động thủ công của doanh nghiệp bạn. Tôi tư vấn chuyển đổi số, tích hợp hệ thống quản lý cơ sở dữ liệu khách hàng (CRM/CDP) và ứng dụng các trợ lý ảo AI thông minh nhất vào website.
                  </p>
                  <div className="flex flex-col gap-3 text-xs">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-purple-500" />
                      <span>Kết nối tự động phễu marketing trực tiếp về CRM/Sales</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 size={16} className="text-purple-500" />
                      <span>Ứng dụng Trợ lý ảo Generative AI tư vấn 24/7 chuyên nghiệp</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {transformServices.map((srv, idx) => (
                    <div key={idx} className="p-5 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-purple-500/10 text-purple-500 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">{srv.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* PROCESS MILESTONES */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">QUY TRÌNH HỢP TÁC</span>
            <h2 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">Cách Tôi Làm Việc Với Doanh Nghiệp</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Mọi dự án đều tuân thủ 4 bước chặt chẽ từ khảo sát ban đầu đến bảo trì đo lường dài hạn nhằm mang lại kết quả tăng trưởng thực chất.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-850 relative">
                <span className="text-xs font-mono font-bold text-orange-500 bg-orange-500/10 border border-orange-500/15 rounded-full px-2.5 py-1 inline-block mb-4">
                  BƯỚC 0{idx + 1}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 leading-tight">{step.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL SECTION - SERVICE ADVICE CTA */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-900 border border-slate-800 text-white rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 via-transparent to-blue-500/5 -z-10" />
          
          <span className="px-3 py-1 bg-orange-500/15 border border-orange-500/20 rounded-full text-[10px] font-mono text-orange-400 font-bold uppercase tracking-wider inline-block">
            HOẠCH ĐỊNH LỘ TRÌNH ĐỘC QUYỀN
          </span>
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Doanh nghiệp của bạn cần giải pháp nào trước tiên?</h3>
          <p className="text-xs md:text-sm text-slate-450 max-w-xl mx-auto leading-relaxed">
            Mỗi doanh nghiệp có một bài toán vận hành riêng. Hãy để tôi giúp bạn chẩn đoán và cấu trúc phễu tiếp cận khách hàng tối ưu nhất cho sản phẩm đặc thù của bạn.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link 
              to="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition shadow-lg shadow-orange-500/15 tracking-wide uppercase"
            >
              Liên Hệ Đặt Lịch Tư Vấn 1-1
            </Link>
            <Link 
              to="/pricing"
              className="bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs px-6 py-3.5 rounded-xl transition tracking-wide uppercase"
            >
              Tham Khảo Bảng Giá Trọn Gói
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
