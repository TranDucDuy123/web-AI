/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useEffect, useState } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

// Page imports
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import CaseStudies from "./pages/CaseStudies";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Pricing from "./pages/Pricing";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";

// Scroll to Top on Route Change component for premium UX flow
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Elegant Custom 404 Page
function NotFound() {
  return (
    <div className="pt-36 pb-24 text-center px-4 max-w-xl mx-auto space-y-6 font-sans">
      <div className="text-orange-500 font-mono font-bold text-7xl">404</div>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Không tìm thấy trang yêu cầu</h2>
      <p className="text-xs text-slate-500 leading-relaxed">
        Đường dẫn bạn truy cập có thể đã hết hạn hoặc không tồn tại. Vui lòng quay lại trang chủ để tiếp tục tham khảo dịch vụ của Nguyễn Minh.
      </p>
      <div className="pt-2">
        <a 
          href="#/"
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition uppercase tracking-wider inline-block"
        >
          Trở Lại Trang Chủ
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preference
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      return saved === "true";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    // Sync dark mode class with HTML document element for tailwind dark mode support
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <Router>
      <ScrollToTop />
      
      {/* App wrapper supporting global theme class toggle */}
      <div className="min-h-screen flex flex-col justify-between bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 selection:bg-orange-500 selection:text-white transition-colors duration-300">
        
        {/* Header Navigation */}
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        
        {/* Main Routed Page Content */}
        <main className="flex-grow animate-fade-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Reusable Floating engagement buttons */}
        <FloatingButtons />

        {/* Master brand footer */}
        <Footer />
        
      </div>
    </Router>
  );
}
