/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, ShieldAlert, Award, FileText, ArrowRight, RefreshCw, Calendar, MessageSquare, Zap, Clock } from "lucide-react";

interface AuditInput {
  businessName: string;
  industry: string;
  hasWebsite: "yes" | "no";
  websiteUrl?: string;
  biggestChallenge: string;
  monthlyAdSpend: string;
  trafficSource: string;
}

export default function DigitalAuditTool() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [inputs, setInputs] = useState<AuditInput>({
    businessName: "",
    industry: "Bán lẻ / Cửa hàng địa phương",
    hasWebsite: "no",
    websiteUrl: "",
    biggestChallenge: "Phụ thuộc quảng cáo Facebook quá lớn",
    monthlyAdSpend: "Dưới 10 triệu / tháng",
    trafficSource: "Chủ yếu từ Mạng xã hội (Facebook, TikTok)",
  });
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (val: "yes" | "no") => {
    setInputs((prev) => ({ ...prev, hasWebsite: val }));
  };

  const startAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.businessName.trim()) {
      alert("Vui lòng nhập tên doanh nghiệp của bạn.");
      return;
    }
    setLoading(true);
    setStep(2);

    // Simulate multi-stage expert audit process
    const stages = [
      "Đang quét thông tin ngành học & đối thủ cạnh tranh...",
      "Phân tích cấu trúc phân bổ nguồn khách hàng...",
      "Đánh giá rủi ro phụ thuộc nền tảng thuê (Rented Land)...",
      "Xây dựng kiến trúc hệ thống tài sản số tối ưu...",
      "Hoàn tất báo cáo chiến lược cá nhân hóa!"
    ];

    let currentStage = 0;
    setLoadingText(stages[0]);

    const interval = setInterval(() => {
      currentStage++;
      if (currentStage < stages.length) {
        setLoadingText(stages[currentStage]);
      } else {
        clearInterval(interval);
        setLoading(false);
        setStep(3);
      }
    }, 1000);
  };

  // Generate dynamic tailored recommendations based on input
  const getAuditResults = () => {
    let score = 45; // default score out of 100
    let severity: "high" | "medium" | "low" = "high";
    let diagnosticTitle = "Nguy Cơ Cao - Phụ Thuộc Nền Tảng Thuê";
    let diagnosticDesc = "Hệ thống tiếp cận khách hàng đang ở trạng thái rủi ro cao do phụ thuộc hoàn toàn vào bên thứ ba.";

    if (inputs.hasWebsite === "yes") {
      score += 20;
    }
    if (inputs.biggestChallenge === "Tỷ lệ chuyển đổi khách hàng thấp") {
      score += 10;
      severity = "medium";
      diagnosticTitle = "Hiệu Suất Chuyển Đổi Chưa Tối Ưu";
      diagnosticDesc = "Doanh nghiệp đã bắt đầu xây dựng phễu nhưng gặp nút thắt lớn ở khâu tối ưu trải nghiệm và lòng tin khách hàng.";
    } else if (inputs.biggestChallenge === "Khách hỏi giá xong im lặng") {
      score += 5;
      severity = "medium";
      diagnosticTitle = "Thiếu Hệ Thống Giáo Dục Lòng Tin";
      diagnosticDesc = "Khách hàng tiếp cận trong trạng thái bộc phát và chưa hiểu giá trị thực tế của sản phẩm trước khi hỏi giá.";
    }

    if (inputs.monthlyAdSpend === "Trên 50 triệu / tháng") {
      score -= 10; // high spend with issues is critical
    }

    return {
      score,
      severity,
      diagnosticTitle,
      diagnosticDesc,
      actionPlan: [
        {
          title: inputs.hasWebsite === "yes" 
            ? "Tối ưu hóa On-page & Trải nghiệm đích" 
            : "Xây dựng Trụ sở số (Website) Độc quyền",
          desc: inputs.hasWebsite === "yes"
            ? "Website hiện tại cần tối ưu lại tốc độ (dưới 2s), cải thiện thiết kế bento tăng uy tín và cấu trúc lại form đăng ký mua hàng."
            : "Ngừng xây nhà trên đất thuê. Thiết kế ngay một website/landing page chuẩn SEO để làm điểm đến cho mọi chiến dịch quảng cáo.",
          icon: Zap
        },
        {
          title: "Chuyển dịch 30% ngân sách quảng cáo sang SEO dài hạn",
          desc: "Đưa các từ khóa giải quyết vấn đề của khách hàng lên top tìm kiếm tự nhiên. Tạo dòng chảy khách hàng ổn định, miễn phí mỗi ngày.",
          icon: FileText
        },
        {
          title: "Số hóa tệp dữ liệu khách hàng (CDP/CRM)",
          desc: "Tích hợp form thu thập thông tin khách hàng tự động trên website. Chăm sóc tự động qua Email/Zalo thay vì chạy quảng cáo lặp lại nhiều lần cho cùng 1 người.",
          icon: Award
        }
      ]
    };
  };

  const results = getAuditResults();

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 text-white shadow-2xl relative overflow-hidden" id="digital-audit-section">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />

      {/* HEADER */}
      <div className="mb-8">
        <span className="px-4 py-1.5 rounded-full text-xs font-mono bg-orange-500/15 text-orange-400 border border-orange-500/20 inline-block mb-3">
          CÔNG CỤ PHÂN TÍCH THÔNG MINH
        </span>
        <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight mb-2">
          Đánh Giá Sức Khỏe Tài Sản Số Doanh Nghiệp
        </h3>
        <p className="text-sm text-slate-400 max-w-2xl">
          Chỉ mất 2 phút cung cấp thông tin. Hệ thống của chuyên gia Nguyễn Minh sẽ tự động phân tích và xuất bản báo cáo chiến lược khắc phục lỗ hổng marketing của bạn.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.form 
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            onSubmit={startAnalysis} 
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Tên Doanh Nghiệp / Thương hiệu *</label>
                <input 
                  type="text" 
                  name="businessName"
                  value={inputs.businessName}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: CozyHome Decor" 
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Ngành Nghề Kinh Doanh</label>
                <select 
                  name="industry"
                  value={inputs.industry}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                >
                  <option>Bán lẻ / Cửa hàng địa phương</option>
                  <option>Sản xuất / Phân phối sỉ</option>
                  <option>Dịch vụ ăn uống (F&B)</option>
                  <option>Dịch vụ chuyên nghiệp (Y tế, Giáo dục, Spa)</option>
                  <option>Bất động sản / Nội thất</option>
                  <option>Công nghệ / Phần mềm SaaS</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Bạn Đã Có Website Chưa?</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => handleRadioChange("yes")}
                    className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition flex items-center justify-center gap-2 ${
                      inputs.hasWebsite === "yes" 
                        ? "bg-orange-500 border-orange-500 text-white" 
                        : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    Đã Có Website
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRadioChange("no")}
                    className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition flex items-center justify-center gap-2 ${
                      inputs.hasWebsite === "no" 
                        ? "bg-orange-500 border-orange-500 text-white" 
                        : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    Chưa Có Website
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  {inputs.hasWebsite === "yes" ? "Link website của bạn (nếu có)" : "Thách thức lớn nhất hiện tại *"}
                </label>
                {inputs.hasWebsite === "yes" ? (
                  <input 
                    type="url" 
                    name="websiteUrl"
                    value={inputs.websiteUrl}
                    onChange={handleInputChange}
                    placeholder="Ví dụ: https://mybusiness.com" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                  />
                ) : (
                  <select 
                    name="biggestChallenge"
                    value={inputs.biggestChallenge}
                    onChange={handleInputChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                  >
                    <option>Phụ thuộc quảng cáo Facebook quá lớn</option>
                    <option>Chưa có kênh tiếp cận khách hàng ổn định</option>
                    <option>Chi phí chạy quảng cáo quá cao, không có lời</option>
                    <option>Khách hỏi giá xong im lặng, tỷ lệ chốt thấp</option>
                    <option>Thương hiệu online mờ nhạt, thiếu uy tín</option>
                  </select>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Ngân sách Ads trung bình / tháng</label>
                <select 
                  name="monthlyAdSpend"
                  value={inputs.monthlyAdSpend}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                >
                  <option>Dưới 10 triệu / tháng</option>
                  <option>Từ 10 - 30 triệu / tháng</option>
                  <option>Từ 30 - 50 triệu / tháng</option>
                  <option>Trên 50 triệu / tháng</option>
                  <option>Không chạy quảng cáo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Nguồn Khách Hàng Đến Nhiều Nhất</label>
                <select 
                  name="trafficSource"
                  value={inputs.trafficSource}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                >
                  <option>Chủ yếu từ Mạng xã hội (Facebook, TikTok)</option>
                  <option>Tìm kiếm tự nhiên từ Google</option>
                  <option>Khách hàng giới thiệu (Word of mouth)</option>
                  <option>Chưa đo lường được nguồn khách</option>
                </select>
              </div>
            </div>

            {inputs.hasWebsite === "yes" && (
              <div className="bg-slate-950/50 border border-slate-850 p-4 rounded-xl">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Thách thức lớn nhất hiện tại với Website của bạn *</label>
                <select 
                  name="biggestChallenge"
                  value={inputs.biggestChallenge}
                  onChange={handleInputChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition"
                >
                  <option>Website có rất ít lượt truy cập (Không có traffic)</option>
                  <option>Tỷ lệ chuyển đổi khách hàng thấp (Có người xem nhưng không mua)</option>
                  <option>Giao diện lỗi thời, tải trang chậm, khó cập nhật sản phẩm</option>
                  <option>Không đo lường được hiệu quả và hành vi người dùng</option>
                </select>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button 
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-8 py-4 rounded-xl transition flex items-center gap-3 shadow-lg shadow-orange-500/20 active:scale-95"
              >
                Tiến Hành Phân Tích Ngay
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.form>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16 text-center space-y-6"
          >
            <div className="relative">
              <RefreshCw size={54} className="text-orange-500 animate-spin" />
              <Zap size={20} className="text-blue-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <h4 className="text-xl font-semibold tracking-tight">Hệ thống đang xử lý dữ liệu chuyên sâu...</h4>
            <p className="text-orange-400 font-mono text-xs max-w-md bg-slate-950 py-2 px-4 rounded-full border border-slate-850">
              {loadingText}
            </p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* SCORE HERO BANNER */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-800">
              <div className="flex flex-col items-center justify-center text-center p-4 border-b lg:border-b-0 lg:border-r border-slate-800">
                <span className="text-slate-400 font-mono text-xs uppercase tracking-wider mb-2">Điểm sức khỏe số</span>
                <div className="relative flex items-center justify-center w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="54" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                    <circle cx="64" cy="64" r="54" stroke="#f97316" strokeWidth="8" fill="transparent" 
                      strokeDasharray={339}
                      strokeDashoffset={339 - (339 * results.score) / 100}
                    />
                  </svg>
                  <span className="absolute text-3xl font-bold font-mono">{results.score}/100</span>
                </div>
                <span className="mt-4 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  {results.score < 60 ? "Cần cải thiện khẩn cấp" : "Đạt yêu cầu tối thiểu"}
                </span>
              </div>

              <div className="lg:col-span-2 flex flex-col justify-center space-y-3 p-2">
                <div className="flex items-center gap-2 text-orange-500">
                  <ShieldAlert size={20} />
                  <span className="text-sm font-mono uppercase tracking-wider font-semibold">Báo Cáo Chẩn Đoán Sơ Bộ</span>
                </div>
                <h4 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">{results.diagnosticTitle}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{results.diagnosticDesc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs font-mono text-slate-400">
                  <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-850">
                    • Thương hiệu: <span className="text-white">{inputs.businessName}</span>
                  </div>
                  <div className="bg-slate-900 px-3 py-2 rounded-lg border border-slate-850">
                    • Ngành: <span className="text-white">{inputs.industry}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* STRATEGIC ACTION ITEMS */}
            <div>
              <h4 className="text-lg font-bold font-sans tracking-tight text-white mb-4 flex items-center gap-2">
                <CheckCircle2 size={20} className="text-orange-500" />
                Lộ Trình Hành Động Khắc Phục Lỗ Hổng Tài Sản Số
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.actionPlan.map((action, idx) => {
                  const Icon = action.icon;
                  return (
                    <div key={idx} className="bg-slate-900/60 p-5 rounded-xl border border-slate-850 flex flex-col space-y-3 hover:border-orange-500/30 transition">
                      <div className="flex justify-between items-center">
                        <span className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono text-orange-400 flex items-center justify-center font-bold">
                          0{idx + 1}
                        </span>
                        <Icon size={18} className="text-orange-400" />
                      </div>
                      <h5 className="font-semibold text-white text-sm tracking-tight leading-snug">{action.title}</h5>
                      <p className="text-xs text-slate-400 leading-relaxed flex-grow">{action.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DIRECT CALL BOOKING ACTION */}
            <div className="bg-gradient-to-r from-orange-500/10 to-blue-500/5 border border-slate-800 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start text-xs font-mono text-orange-400">
                  <Calendar size={14} />
                  <span>ƯU ĐÃI RIÊNG CHO BÁO CÁO NÀY</span>
                </div>
                <h5 className="text-lg font-bold tracking-tight text-white">Đăng ký 15 phút tư vấn trực tiếp miễn phí 1-1</h5>
                <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                  Nguyen Minh sẽ trực tiếp phân tích sâu hơn dữ liệu của bạn và lên bản vẽ chi tiết cho dự án của doanh nghiệp qua Google Meet. Không thu thêm bất cứ khoản phí nào.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                <button 
                  onClick={() => {
                    const el = document.getElementById("consultation-booking-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs px-6 py-3.5 rounded-lg transition text-center shadow-lg shadow-orange-500/15"
                >
                  Đặt Lịch 1-1 Ngay
                </button>
                <button 
                  onClick={() => setStep(1)}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 font-semibold text-xs px-6 py-3.5 rounded-lg transition text-center"
                >
                  Đánh giá lại
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
