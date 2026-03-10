import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, ChevronRight, HelpCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useChat } from "../../context/ChatContext";
import { useNavigate } from "react-router";

export function AIChatScreen() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { messages, isTyping, sendMessage } = useChat();
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // @ts-ignore
  const tg = window.Telegram?.WebApp;
  const user = tg?.initDataUnsafe?.user;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    await sendMessage(text, user, t, tg);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatText = (text: string) => {
    if (!text) return "";
    return text.split("\n").map((line, i) => (
      <React.Fragment key={i}>
        {line.replace(/\*\*(.*?)\*\*/g, "$1")}
        {i < text.split("\n").length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <div className="flex flex-col h-full bg-[#111118]">
      {/* AI Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00529B] to-[#A855F7] flex items-center justify-center">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <p className="text-white text-[14px] font-bold">{t.aiLibrarian}</p>
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${isTyping ? "bg-orange-400 animate-pulse" : "bg-green-400 animate-pulse"}`} />
            <p className="text-[#8B8B9A] text-[11px] font-medium">{isTyping ? "Жауап беруде..." : t.onlineStatus}</p>
          </div>
        </div>
      </div>

      {/* FAQ Link */}
      <div className="pt-3 pb-2 border-b border-white/5">
        <button
          onClick={() => navigate("/faq")}
          className="w-[calc(100%-32px)] mx-4 flex items-center justify-between p-3.5 rounded-2xl bg-[#1A1A27] border border-white/10 active:scale-[0.98] transition-all group shadow-lg"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#00529B]/15 flex items-center justify-center">
              <HelpCircle size={16} className="text-[#00529B]" />
            </div>
            <p className="text-white text-[13px] font-semibold">{t.faqTitle}</p>
          </div>
          <ChevronRight size={16} className="text-[#5A5A6E] group-hover:text-white transition-colors" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-hide">
        {messages.length === 0 && (
          <div className="py-10 text-center text-[#5A5A6E] opacity-50">
            <Bot size={40} className="mx-auto mb-4" />
            <p className="text-sm font-medium">{t.aiGreeting}</p>
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            {/* Avatar */}
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${msg.role === "bot"
                ? "bg-gradient-to-br from-[#00529B] to-[#A855F7]"
                : "bg-[#1A1A27] border border-white/10"
                }`}
            >
              {msg.role === "bot" ? (
                <Bot size={14} className="text-white" />
              ) : (
                <User size={13} className="text-[#8B8B9A]" />
              )}
            </div>

            {/* Bubble */}
            <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              <div
                className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-md ${msg.role === "user"
                  ? "bg-[#00529B] text-white rounded-tr-sm"
                  : "bg-[#1A1A27] text-white/90 border border-white/5 rounded-tl-sm"
                  }`}
              >
                {formatText(msg.text)}
              </div>
              <span className="text-[10px] text-[#5A5A6E] px-1">{msg.time}</span>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-2.5 items-end">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00529B] to-[#A855F7] flex items-center justify-center flex-shrink-0">
              <Bot size={14} className="text-white" />
            </div>
            <div className="px-4 py-3 bg-[#1A1A27] border border-white/5 rounded-2xl rounded-tl-sm flex items-center gap-1 shadow-md">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 bg-[#5A5A6E] rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 pb-8 border-t border-white/5 bg-[#111118]">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.typeMessage}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#1A1A27] border border-white/10 text-white text-[13px] placeholder-[#5A5A6E] outline-none focus:border-[#00529B]/40 transition-colors"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0 transition-all ${input.trim() && !isTyping
              ? "bg-[#00529B] text-white shadow-lg"
              : "bg-[#1A1A27] border border-white/8 text-[#5A5A6E]"
              }`}
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[#5A5A6E] text-[10px] text-center mt-2.5 font-medium">
          {t.aiDisclaimer}
        </p>
      </div>
    </div>
  );
}
