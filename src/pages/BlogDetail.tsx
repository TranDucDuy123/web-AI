/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, ArrowRight, User, Coffee, HelpCircle, AlertCircle } from "lucide-react";
import { BLOG_ARTICLES } from "../data";

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();

  const article = useMemo(() => {
    return BLOG_ARTICLES.find((art) => art.slug === slug);
  }, [slug]);

  const recentArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((art) => art.slug !== slug).slice(0, 3);
  }, [slug]);

  if (!article) {
    return (
      <div className="pt-32 pb-20 max-w-xl mx-auto text-center px-4 space-y-6">
        <div className="p-3 bg-red-500/10 text-red-500 rounded-full w-fit mx-auto">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold">Không tìm thấy bài viết!</h2>
        <p className="text-sm text-slate-500">Bài viết bạn yêu cầu không tồn tại hoặc đã được thay đổi đường dẫn.</p>
        <Link 
          to="/blog" 
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition inline-block uppercase"
        >
          Quay lại danh mục Blog
        </Link>
      </div>
    );
  }

  // Format content body into structured paragraphs/elements based on simple tag markings
  const renderFormattedContent = (contentStr: string) => {
    const lines = contentStr.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-4" />;
      
      // Headers
      if (trimmed.startsWith("### ")) {
        return (
          <h4 key={idx} className="text-base md:text-lg font-bold text-slate-900 dark:text-white mt-6 mb-2 tracking-tight">
            {trimmed.replace("### ", "")}
          </h4>
        );
      }
      if (trimmed.startsWith("## ")) {
        return (
          <h3 key={idx} className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mt-8 mb-3 tracking-tight border-b border-slate-100 dark:border-slate-850 pb-2">
            {trimmed.replace("## ", "")}
          </h3>
        );
      }

      // Bullet points
      if (trimmed.startsWith("* ")) {
        return (
          <li key={idx} className="list-disc list-inside text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed ml-4 mb-2">
            {trimmed.replace("* ", "")}
          </li>
        );
      }

      // Special code notation
      if (trimmed.startsWith("`") && trimmed.endsWith("`")) {
        return (
          <code key={idx} className="block bg-slate-100 dark:bg-slate-900 font-mono text-xs p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-orange-500 my-3 overflow-x-auto">
            {trimmed.replace(/`/g, "")}
          </code>
        );
      }

      // Standard Paragraph
      return (
        <p key={idx} className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 whitespace-pre-line">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="font-sans pt-28 pb-16 text-slate-700 bg-white dark:bg-slate-950 dark:text-slate-300 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Back Link button */}
        <div className="mb-8">
          <Link 
            to="/blog" 
            className="text-xs font-semibold text-slate-500 hover:text-orange-500 transition flex items-center gap-1.5 font-mono uppercase"
          >
            <ArrowLeft size={14} />
            Quay lại tủ sách cẩm nang
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main article content col */}
          <article className="lg:col-span-8 space-y-6">
            
            {/* Metadata and Title */}
            <div className="space-y-3">
              <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-[10px] font-mono font-bold rounded-full uppercase">
                {article.categoryLabel}
              </span>
              
              <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-b border-slate-100 dark:border-slate-900 pb-4">
                <div className="flex items-center gap-1.5">
                  <User size={14} />
                  <span>Viết bởi {article.author.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{article.publishedAt}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>

            {/* Main Featured Image */}
            <div className="h-64 md:h-96 rounded-3xl overflow-hidden shadow-sm">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Rendered Body Text */}
            <div className="prose dark:prose-invert max-w-none pt-4">
              {renderFormattedContent(article.content)}
            </div>

            {/* Author box */}
            <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-4 mt-10">
              <img 
                src={article.author.avatar} 
                alt={article.author.name} 
                className="w-14 h-14 rounded-full object-cover border border-slate-200"
              />
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-none">{article.author.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono font-bold leading-none">{article.author.role}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Chuyên gia cố vấn tài sản số và cấu trúc phễu marketing chuẩn SEO. Trực tiếp biên soạn các kiến thức cốt lõi giải phẫu kỹ thuật và kinh doanh bình dân nhất cho SME.
                </p>
              </div>
            </div>

          </article>

          {/* Sidebar col */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Recent Articles list */}
            <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl space-y-4">
              <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">Bài viết liên quan</h3>
              
              <div className="flex flex-col gap-4">
                {recentArticles.map((art) => (
                  <Link 
                    key={art.id} 
                    to={`/blog/${art.slug}`}
                    className="flex gap-3 group"
                  >
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                    />
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-orange-500 leading-tight transition line-clamp-2">
                        {art.title}
                      </h4>
                      <span className="text-[9px] text-slate-400 font-mono block">{art.publishedAt}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter form */}
            <div className="bg-slate-950 text-white p-6 rounded-2xl border border-slate-800 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl" />
              <h3 className="font-bold text-sm tracking-tight">Đăng Ký Nhận Bản Tin Định Kỳ</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nhận các bài viết phân tích lỗ hổng marketing và chiến lược SEO Onpage thực tế được gửi trực tiếp từ Nguyễn Minh.
              </p>
              
              <Link 
                to="/resources"
                className="bg-orange-500 hover:bg-orange-600 text-white text-center font-bold text-xs py-3 rounded-xl transition block"
              >
                Nhận Tài Nguyên Miễn Phí
              </Link>
            </div>

          </aside>

        </div>
      </div>

    </div>
  );
}
