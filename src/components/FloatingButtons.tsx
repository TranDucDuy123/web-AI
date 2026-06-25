/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Phone, ArrowUp, Send, X, MessageCircle, Info } from "lucide-react";

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string; time: string }>>([
    {
      sender: "bot",
      text: "Chào anh/chị! Nguyễn Minh có thể giúp gì cho anh/chị trong việc xây dựng hệ thống website và bứt phá khách hàng tự nhiên từ SEO?",
      time: "Vừa xong"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const newMsg = { sender: "user" as const, text: textToSend, time: "Vừa xong" };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate smart bot response based on trigger words
    setTimeout(() => {
      let botResponse = "Cảm ơn thông tin của anh/chị. Minh đã ghi nhận yêu cầu tư vấn. Anh/chị có thể đặt lịch hẹn trực tuyến 1-1 miễn phí hoặc gọi trực tiếp hotline 090.123.4567 để trao đổi nhanh nhất nhé!";
      
      const lower = textToSend.toLowerCase();
      if (lower.includes("web") || lower.includes("website") || lower.includes("landing")) {
        botResponse = "Về Website: Minh chuyên thiết kế web chuẩn SEO bằng React hoặc CMS tối ưu tốc độ <1.5s, tích hợp sẵn hệ thống thu thập lead tự động. Anh/chị đang cần làm website giới thiệu công ty hay trang bán hàng?";
      } else if (lower.includes("seo") || lower.includes("google") || lower.includes("top")) {
        botResponse = "Về SEO: Minh triển khai SEO tổng thể kết hợp tối ưu Local Maps để tạo nguồn khách tự nhiên bền vững. Giúp bạn không phụ thuộc vào quảng cáo Facebook. Bạn đã có website chưa hay cần làm mới từ đầu?";
      } else if (lower.includes("gia") || lower.includes("bao nhieu") || lower.includes("chi phi") || lower.includes("báo giá")) {
        botResponse = "Minh có các gói giải pháp từ Landing Page (4.9M) đến Website Doanh nghiệp trọn gói (12.5M). Để có báo giá chính xác cho tính năng bạn cần, bạn có thể tham khảo mục bảng giá trên thanh điều hướng hoặc để lại số điện thoại ở đây nhé!";
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse, time: "Vừa xong" }]);
      setIsTyping(false);
    }, 1200);
  };

  const sendPresetOption = (optionText: string) => {
    handleSendMessage(optionText);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {/* CHAT BOX WINDOW */}
      <AnimatePresence>
        {showChat && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="w-80 md:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-2 text-slate-800 dark:text-slate-100 flex flex-col h-[400px]"
          >
            {/* Chat header */}
            <div className="bg-slate-900 dark:bg-slate-950 text-white p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" 
                    alt="Nguyễn Minh Avatar" 
                    className="w-10 h-10 rounded-full border border-slate-700 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs md:text-sm tracking-tight leading-none">Nguyễn Minh</h4>
                  <span className="text-[10px] text-green-400 font-mono">Trực tuyến tự động</span>
                </div>
              </div>
              <button 
                onClick={() => setShowChat(false)}
                className="p-1 hover:bg-slate-800 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat message history */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-950/40 text-xs md:text-sm">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                    msg.sender === "user" 
                      ? "bg-orange-500 text-white rounded-tr-none" 
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-tl-none text-slate-700 dark:text-slate-300"
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    <span className="text-[9px] text-slate-400 block mt-1 text-right">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-tl-none p-3 max-w-[80%]">
                    <span className="flex gap-1 items-center py-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat presets */}
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/20 border-t border-slate-100 dark:border-slate-850 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none text-[10px]">
              <button 
                onClick={() => sendPresetOption("Tư vấn thiết kế Web")}
                className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition text-slate-600 dark:text-slate-400"
              >
                🖥️ Thiết kế Web
              </button>
              <button 
                onClick={() => sendPresetOption("Tư vấn SEO lên Top")}
                className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition text-slate-600 dark:text-slate-400"
              >
                🔍 SEO Lên Top
              </button>
              <button 
                onClick={() => sendPresetOption("Báo giá các gói")}
                className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full hover:border-orange-500 hover:text-orange-500 transition text-slate-600 dark:text-slate-400"
              >
                💎 Báo Giá Dịch Vụ
              </button>
            </div>

            {/* Chat footer input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2"
            >
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Nhập câu hỏi của bạn..."
                className="flex-grow bg-slate-100 dark:bg-slate-950 border-none outline-none rounded-xl px-4 py-2 text-xs md:text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
              />
              <button 
                type="submit"
                className="p-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK FLOATING SOCIALS & WIDGETS */}
      <div className="flex flex-col gap-2 items-end">
        {/* Messenger button */}
        <a 
          href="https://m.me/yourprofile" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300"
          title="Chat qua Facebook Messenger"
        >
          <MessageCircle size={22} />
        </a>

        {/* Zalo button */}
        <a 
          href="https://zalo.me/yourphone" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 text-white flex items-center justify-center font-bold text-sm shadow-lg hover:scale-110 transition duration-300"
          title="Chat qua Zalo"
        >
          Zalo
        </a>

        {/* Phone call button */}
        <a 
          href="tel:0901234567" 
          className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300"
          title="Gọi hotline tư vấn"
        >
          <Phone size={20} className="animate-pulse" />
        </a>

        {/* AI Mini assistant toggle */}
        <button 
          onClick={() => setShowChat((prev) => !prev)}
          className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 relative ${
            showChat 
              ? "bg-slate-900 text-white rotate-90" 
              : "bg-orange-500 text-white hover:scale-105 shadow-orange-500/20"
          }`}
          title="Trợ lý tự động"
        >
          {showChat ? (
            <X size={24} />
          ) : (
            <>
              <MessageSquare size={24} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-[10px] text-white rounded-full flex items-center justify-center font-bold font-mono border-2 border-white dark:border-slate-900 animate-bounce">
                1
              </span>
            </>
          )}
        </button>

        {/* Back To Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-slate-900 dark:bg-slate-800 text-slate-300 hover:text-white border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-lg hover:scale-110 transition duration-300"
              title="Về đầu trang"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
