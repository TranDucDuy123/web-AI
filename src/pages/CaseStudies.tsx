/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { BookOpen, AlertTriangle, ShieldCheck, HelpCircle, Check, ArrowRight, Lightbulb, TrendingUp } from "lucide-react";
import { CASE_STUDIES } from "../data";
import { CaseStudy } from "../types";

export default function CaseStudies() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(CASE_STUDIES[0]);

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HERO BANNER */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">CASE STUDIES THỰC TẾ</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Giải Quyết Bài Toán <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Doanh Thu</span> Thực Tế
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Xem phân tích chi tiết các vấn đề của doanh nghiệp ngoài thực tế và phương pháp thiết kế giải pháp chiến lược bứt phá.
          </p>
        </div>
      </section>

      {/* CASE STUDIES SPLIT VIEW */}
      <section className="py-16 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column - Study list selection */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase block mb-2">DANH SÁCH KHẢO SÁT CHUYÊN SÂU</span>
              
              <div className="flex flex-col gap-3">
                {CASE_STUDIES.map((study) => (
                  <button
                    key={study.id}
                    onClick={() => setActiveStudy(study)}
                    className={`p-5 rounded-2xl border text-left transition flex flex-col space-y-3 ${
                      activeStudy?.id === study.id
                        ? "bg-slate-950 text-white border-slate-950 shadow-lg dark:bg-slate-900 dark:border-slate-800"
                        : "bg-slate-50 dark:bg-slate-900/30 border-slate-150 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    <span className="text-[9px] font-mono uppercase font-bold tracking-wider text-orange-500">
                      {study.category}
                    </span>
                    <h3 className="font-bold text-sm tracking-tight leading-snug line-clamp-2">
                      {study.title}
                    </h3>
                    <p className="text-[11px] leading-relaxed text-slate-400 line-clamp-2">
                      {study.excerpt}
                    </p>
                    <span className="text-[10px] font-bold font-mono flex items-center gap-1 mt-1">
                      XEM CHI TIẾT PHÂN TÍCH
                      <ArrowRight size={12} />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Active Study Article Detail */}
            <div className="lg:col-span-8">
              {activeStudy ? (
                <motion.article 
                  key={activeStudy.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8 bg-slate-50 dark:bg-slate-900/20 border border-slate-150 dark:border-slate-850 p-6 md:p-10 rounded-3xl"
                >
                  {/* Article main header */}
                  <div className="space-y-3">
                    <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-[10px] font-mono font-bold rounded-full uppercase">
                      {activeStudy.category}
                    </span>
                    <h2 className="text-xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                      {activeStudy.title}
                    </h2>
                  </div>

                  {/* Header Image */}
                  <div className="h-56 md:h-72 rounded-2xl overflow-hidden shadow-sm">
                    <img 
                      src={activeStudy.image} 
                      alt={activeStudy.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* STEP-BY-STEP STRATEGIC PROBLEM SOLVING ANALYSIS */}
                  <div className="space-y-6">
                    
                    {/* Challenge */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-red-500 font-bold text-xs font-mono uppercase">
                        <AlertTriangle size={16} />
                        <span>Thách Thức Đặt Ra (The Challenge)</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed pl-6 border-l-2 border-red-500/30">
                        {activeStudy.challenge}
                      </p>
                    </div>

                    {/* Root Cause */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-orange-500 font-bold text-xs font-mono uppercase">
                        <HelpCircle size={16} />
                        <span>Nguyên Nhân Cốt Lõi (Root Cause)</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed pl-6 border-l-2 border-orange-500/30">
                        {activeStudy.rootCause}
                      </p>
                    </div>

                    {/* Strategy */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-blue-500 font-bold text-xs font-mono uppercase">
                        <Lightbulb size={16} />
                        <span>Giải Pháp Chiến Lược (The Strategy)</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed pl-6 border-l-2 border-blue-500/30">
                        {activeStudy.strategy}
                      </p>
                    </div>

                    {/* Implementation */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-purple-500 font-bold text-xs font-mono uppercase">
                        <BookOpen size={16} />
                        <span>Chi Tiết Triển Khai (Implementation)</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 whitespace-pre-line leading-relaxed pl-6 border-l-2 border-purple-500/30">
                        {activeStudy.implementation}
                      </p>
                    </div>

                    {/* Outcome */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-green-500 font-bold text-xs font-mono uppercase">
                        <TrendingUp size={16} />
                        <span>Kết Quả Đo Lường (The Outcome)</span>
                      </div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed pl-6 border-l-2 border-green-500/30">
                        {activeStudy.outcome}
                      </p>
                    </div>

                  </div>

                  {/* Lessons Learned Section */}
                  <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
                    <h4 className="font-bold text-sm tracking-wide text-slate-900 dark:text-white uppercase flex items-center gap-2 font-mono">
                      <ShieldCheck size={18} className="text-green-500" />
                      BÀI HỌC KINH NGHIỆM ĐẮT GIÁ
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {activeStudy.lessonsLearned.map((lesson, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-150 dark:border-slate-800 flex flex-col space-y-2">
                          <span className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                            0{idx + 1}
                          </span>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            {lesson}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.article>
              ) : (
                <div className="text-center py-24 bg-slate-50 dark:bg-slate-900/10 rounded-3xl border border-slate-150 dark:border-slate-850">
                  <p className="text-slate-400 text-sm">Vui lòng chọn một khảo sát chuyên sâu bên trái để xem nội dung.</p>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* REDIRECT CONSULTATION CTA */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">Website của bạn có đang mắc các điểm nghẽn tương tự?</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Đặt lịch trao đổi trực tiếp 1-1 để chúng ta phân tích dữ liệu, bóc tách vấn đề và lập phương án tháo gỡ điểm nghẽn bán hàng ngay hôm nay.
          </p>
          <div className="flex justify-center">
            <Link 
              to="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition uppercase tracking-wide inline-block shadow-md shadow-orange-500/15"
            >
              Đăng Ký Đặt Lịch Tư Vấn 1-1
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
