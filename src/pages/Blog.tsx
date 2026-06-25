/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, BookOpen, Coffee, MessageSquare, Flame } from "lucide-react";
import { BLOG_ARTICLES } from "../data";
import { BlogArticle } from "../types";

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>(" ");

  const categories = [
    { value: "all", label: "Tất cả", icon: BookOpen },
    { value: "digital-coffee", label: "Cà phê số", icon: Coffee },
    { value: "reverse-thinking", label: "Tư duy ngược", icon: Flame },
    { value: "market-analysis", label: "Phân tích thị trường", icon: Search },
    { value: "problem-solving", label: "Gỡ điểm nghẽn", icon: MessageSquare }
  ];

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((art) => {
      const matchesCategory = activeCategory === "all" || art.category === activeCategory;
      const matchesSearch = 
        art.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        art.excerpt.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
        art.tags.some((tag) => tag.toLowerCase().includes(searchQuery.trim().toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      {/* HEADER HERO */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest block">BLOG TƯ VẤN KIẾN THỨC</span>
          <h1 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight">
            Cẩm Nang Xây Dựng <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">Tài Sản Số</span> Thực Chiến
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Nơi Nguyễn Minh giải thích bình dân các khái niệm công nghệ, chia sẻ bài học thất bại thực tế và cập nhật xu hướng tiếp thị số mới nhất.
          </p>
        </div>
      </section>

      {/* FILTER & SEARCH PANEL */}
      <section className="py-12 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-6">
            {/* Category tabs selection */}
            <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.value}
                    onClick={() => setActiveCategory(cat.value)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 uppercase tracking-wider ${
                      activeCategory === cat.value
                        ? "bg-orange-500 text-white shadow-md shadow-orange-500/10"
                        : "bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <Icon size={14} />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Tìm bài viết, thẻ từ khóa..."
                value={searchQuery === " " ? "" : searchQuery}
                onChange={(e) => setSearchQuery(e.target.value || " ")}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          {/* LIST ARTICLE RESULTS */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <p className="text-slate-400 text-sm">Không tìm thấy bài viết nào khớp với nội dung tìm kiếm.</p>
              <button 
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery(" ");
                }}
                className="text-xs text-orange-500 font-bold uppercase tracking-wider underline hover:text-orange-600"
              >
                Xem toàn bộ bài viết
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((blog) => (
                <div 
                  key={blog.id} 
                  className="bg-slate-50/50 dark:bg-slate-900/10 rounded-2xl border border-slate-200/60 dark:border-slate-850 overflow-hidden shadow-sm flex flex-col group hover:shadow-lg transition"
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
                    
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {blog.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-100 dark:bg-slate-900 px-2 py-0.5 text-[9px] text-slate-400 rounded font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-900/50 flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <img src={blog.author.avatar} alt={blog.author.name} className="w-6 h-6 rounded-full object-cover border border-slate-200" />
                        <span className="font-semibold text-[10px] text-slate-600 dark:text-slate-300">{blog.author.name}</span>
                      </div>
                      
                      <Link 
                        to={`/blog/${blog.slug}`} 
                        className="text-orange-500 hover:text-orange-600 font-bold flex items-center gap-0.5 font-mono text-[11px]"
                      >
                        ĐỌC TIẾP
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
