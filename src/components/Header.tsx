/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, Monitor, Search, Globe, Layout, Lightbulb, Sun, Moon, ArrowRight } from "lucide-react";
import { BRAND_NAME, BRAND_TITLE } from "../data";

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const navItems = [
    { name: "Trang Chủ", path: "/" },
    { name: "Giới Thiệu", path: "/about" },
    { name: "Dự Án", path: "/projects" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Cẩm Nang Blog", path: "/blog" },
    { name: "Bảng Giá", path: "/pricing" },
    { name: "Tài Nguyên", path: "/resources" },
    { name: "Liên Hệ", path: "/contact" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-100 dark:border-slate-900 py-3" 
          : "bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center font-bold text-lg border border-slate-800 dark:border-slate-700 shadow-sm relative overflow-hidden">
            <span className="relative z-10 font-sans group-hover:scale-110 transition">M</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-sm tracking-tight text-slate-900 dark:text-white uppercase leading-none">
              {BRAND_NAME}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Digital Strategist
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {/* Main Home link */}
          <NavLink 
            to="/"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Trang Chủ
          </NavLink>

          <NavLink 
            to="/about"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Giới Thiệu
          </NavLink>

          {/* MEGA DROPDOWN - Services */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <NavLink 
              to="/services"
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition flex items-center gap-1 ${
                  isActive || location.pathname === "/services"
                    ? "text-orange-500 bg-orange-500/5" 
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
                }`
              }
            >
              Dịch Vụ
              <ChevronDown size={14} className={`transition duration-200 ${servicesDropdownOpen ? "rotate-180" : ""}`} />
            </NavLink>

            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 transform -translate-x-1/2 mt-1 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-4 grid grid-cols-1 gap-2"
                >
                  <Link 
                    to="/services" 
                    className="p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950 flex items-start gap-3 group transition"
                  >
                    <div className="p-1.5 rounded-md bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition">
                      <Layout size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">Phát Triển Website</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Landing Pages, Doanh nghiệp, Chuẩn SEO</p>
                    </div>
                  </Link>

                  <Link 
                    to="/services" 
                    className="p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950 flex items-start gap-3 group transition"
                  >
                    <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition">
                      <Search size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">Dịch Vụ SEO Tổng Thể</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Thống trị tìm kiếm Google, SEO Bản đồ</p>
                    </div>
                  </Link>

                  <Link 
                    to="/services" 
                    className="p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950 flex items-start gap-3 group transition"
                  >
                    <div className="p-1.5 rounded-md bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white transition">
                      <Globe size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">Digital Marketing Đa Kênh</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Google Ads, Facebook Ads & TikTok Ads</p>
                    </div>
                  </Link>

                  <Link 
                    to="/services" 
                    className="p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-950 flex items-start gap-3 group transition"
                  >
                    <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition">
                      <Monitor size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-950 dark:text-white leading-tight">Chuyển Đổi Số & AI</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">Tích hợp CRM, Tự động hóa, Chatbot AI</p>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink 
            to="/projects"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Dự Án
          </NavLink>

          <NavLink 
            to="/case-studies"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Case Studies
          </NavLink>

          <NavLink 
            to="/blog"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Blog
          </NavLink>

          <NavLink 
            to="/pricing"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Bảng Giá
          </NavLink>

          <NavLink 
            to="/resources"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Tài Nguyên
          </NavLink>

          <NavLink 
            to="/contact"
            className={({ isActive }) => 
              `px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition ${
                isActive 
                  ? "text-orange-500 bg-orange-500/5" 
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-900/50"
              }`
            }
          >
            Liên Hệ
          </NavLink>
        </nav>

        {/* ACTIONS PANEL (Theme toggle & Audit tool shortcut) */}
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition"
            title="Đổi giao diện"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={() => {
              const el = document.getElementById("digital-audit-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              } else {
                window.location.href = "/#digital-audit-section";
              }
            }}
            className="bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-900 dark:hover:bg-slate-100 transition px-4 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase border border-slate-800 dark:border-white shadow-sm flex items-center gap-1.5"
          >
            Đo Lường Doanh Nghiệp
            <ArrowRight size={12} />
          </button>
        </div>

        {/* MOBILE CONTROL PANELS */}
        <div className="lg:hidden flex items-center gap-3">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 absolute top-full left-0 right-0 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2 flex flex-col">
              {navItems.map((item) => (
                <NavLink 
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => 
                    `px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition ${
                      isActive 
                        ? "text-orange-500 bg-orange-500/5" 
                        : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <Link 
                to="/services" 
                className="px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase text-slate-700 dark:text-slate-300"
              >
                Các Dịch Vụ
              </Link>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-900 px-4">
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => {
                      const el = document.getElementById("digital-audit-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }, 300);
                  }}
                  className="w-full bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-center py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider block"
                >
                  Đo Lường Doanh Nghiệp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
