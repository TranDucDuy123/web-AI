/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Check, Globe, Code, ArrowRight, ExternalLink, Cpu } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>(" ");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { value: "all", label: "Tất Cả" },
    { value: "website", label: "Thiết Kế Web" },
    { value: "seo", label: "SEO Services" },
    { value: "marketing", label: "Digital Marketing" },
    { value: "automation", label: "Tự Động Hóa / AI" }
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      const matchesCategory = selectedCategory === "all" || proj.category === selectedCategory;
      const matchesSearch = 
        proj.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        proj.clientName.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        proj.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.trim().toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HEADER HERO */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">DỰ ÁN ĐÃ HOÀN THÀNH</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Kho Dự Án <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Thực Chiến</span> Tạo Tăng Trưởng Đột Phá
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Xem cách Nguyễn Minh trực tiếp gỡ nút thắt, thiết kế và phát triển hệ thống tài sản số cho các doanh nghiệp đa dạng lĩnh vực.
          </p>
        </div>
      </section>

      {/* FILTER & SEARCH PANEL */}
      <section className="py-10 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category selection */}
            <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition uppercase tracking-wider ${
                    selectedCategory === cat.value
                      ? "bg-orange-500 text-white"
                      : "bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Tìm dự án, công nghệ, thương hiệu..."
                value={searchQuery === " " ? "" : searchQuery}
                onChange={(e) => setSearchQuery(e.target.value || " ")}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* List or grid of projects */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="text-slate-400 text-sm">Không tìm thấy dự án nào khớp với bộ lọc hiện tại.</p>
              <button 
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery(" ");
                }}
                className="text-xs text-orange-500 font-bold uppercase tracking-wider underline hover:text-orange-600"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((proj) => (
                <motion.div 
                  layout
                  key={proj.id} 
                  className="bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-slate-200/60 dark:border-slate-850 overflow-hidden shadow-sm flex flex-col group hover:shadow-lg transition cursor-pointer"
                  onClick={() => setActiveProject(proj)}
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
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>{proj.clientName}</span>
                      <span>{proj.industry}</span>
                    </div>
                    
                    <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-orange-500 transition line-clamp-2">
                      {proj.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-grow line-clamp-3">
                      {proj.description}
                    </p>
                    
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900/50 flex flex-wrap gap-1.5">
                      {proj.techStack.map((tech, idx) => (
                        <span key={idx} className="bg-slate-100 dark:bg-slate-900 px-2 py-0.5 text-[9px] text-slate-500 dark:text-slate-400 rounded font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex justify-end text-xs text-orange-500 font-bold items-center gap-1 group-hover:translate-x-1.5 transition">
                      <span>XEM CHI TIẾT</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100 flex flex-col max-h-[85vh]"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-slate-150 dark:border-slate-850 flex justify-between items-start">
                <div>
                  <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-[10px] font-mono font-bold rounded-full uppercase">
                    {activeProject.categoryLabel}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs text-slate-450 mt-1">
                    Khách hàng: <span className="text-slate-800 dark:text-slate-200 font-semibold">{activeProject.clientName}</span> • Lĩnh vực: <span className="text-slate-800 dark:text-slate-200 font-semibold">{activeProject.industry}</span>
                  </p>
                </div>
                <button 
                  onClick={() => setActiveProject(null)}
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition shrink-0"
                  title="Đóng cửa sổ"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-grow">
                {/* Image panel */}
                <div className="h-64 md:h-80 rounded-2xl overflow-hidden relative">
                  <img 
                    src={activeProject.image} 
                    alt={activeProject.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                </div>

                {/* Structured details (Bento Grid Style) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Bối cảnh & Thách thức */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-850 space-y-2">
                    <span className="text-[10px] font-mono text-red-500 font-bold uppercase tracking-wider">01. Thách thức lớn của doanh nghiệp</span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Bối Cảnh Trước Dự Án</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{activeProject.details.problem}</p>
                  </div>

                  {/* Phân tích khoa học */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-850 space-y-2">
                    <span className="text-[10px] font-mono text-orange-500 font-bold uppercase tracking-wider">02. Phân tích điểm nghẽn</span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Phát Hiện Từ Chuyên Gia</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{activeProject.details.analysis}</p>
                  </div>

                  {/* Giải pháp cốt lõi */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-850 space-y-2">
                    <span className="text-[10px] font-mono text-blue-500 font-bold uppercase tracking-wider">03. Giải pháp đề xuất</span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Cấu Trúc Hệ Thống Lại</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{activeProject.details.solution}</p>
                  </div>

                  {/* Chi tiết triển khai */}
                  <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-150 dark:border-slate-850 space-y-2">
                    <span className="text-[10px] font-mono text-purple-500 font-bold uppercase tracking-wider">04. Tiến trình thực hiện</span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">Lập Trình & Tối Ưu Hóa</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{activeProject.details.implementation}</p>
                  </div>
                </div>

                {/* Kết quả thực tế (Green Check Box) */}
                <div className="bg-green-500/5 border border-green-500/10 p-6 rounded-2xl space-y-3">
                  <span className="text-[10px] font-mono text-green-500 font-bold uppercase tracking-wider">05. Kết quả thực chất được đo lường</span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white leading-none">ROI & Hiệu Suất Tăng Trưởng</h4>
                  
                  <ul className="space-y-2 pt-1 text-xs text-slate-600 dark:text-slate-300">
                    {activeProject.details.results.map((res, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check size={16} className="text-green-500 shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack used */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">Hệ Thống Công Nghệ Triển Khai</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech, idx) => (
                      <span key={idx} className="bg-slate-100 dark:bg-slate-900 px-3 py-1 text-xs text-slate-600 dark:text-slate-400 rounded-lg font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Modal action */}
              <div className="p-6 border-t border-slate-150 dark:border-slate-850 flex justify-end gap-3 bg-slate-50 dark:bg-slate-950">
                <button 
                  onClick={() => setActiveProject(null)}
                  className="bg-slate-200 dark:bg-slate-900 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-semibold text-xs px-5 py-3 rounded-xl transition"
                >
                  Đóng Lại
                </button>
                <Link 
                  to="/contact"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition uppercase tracking-wide flex items-center gap-1.5 shadow-md shadow-orange-500/10"
                >
                  Tư Vấn Giải Pháp Tương Tự
                  <ExternalLink size={14} />
                </Link>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
