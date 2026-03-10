import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Search, MapPin, Bot, User, Bell, ChevronDown } from "lucide-react";
import { useLanguage, Language } from "../context/LanguageContext";

const LANGUAGES: Language[] = ["KZ", "RU", "EN"];

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifCount] = useState(0);

  // @ts-ignore
  const tg = window.Telegram?.WebApp;

  React.useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor('#111118');
      tg.setBackgroundColor('#111118');

      if (tg.isVersionAtLeast('7.7') && typeof tg.disableVerticalSwipe === 'function') {
        tg.disableVerticalSwipe();
      }
    }
  }, [tg]);

  const navItems = [
    { path: "/", icon: Home, label: t.home },
    { path: "/search", icon: Search, label: t.search },
    { path: "/ai-chat", icon: Bot, label: t.aiChat },
    { path: "/map", icon: MapPin, label: t.map },
    { path: "/profile", icon: User, label: t.profile },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleNav = (path: string) => {
    tg?.HapticFeedback?.impactOccurred('light');
    navigate(path);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#111118] font-sans">
      <div className="relative flex flex-col w-full h-screen overflow-hidden max-w-[500px]">
        {/* Top Bar - Clean Premium */}
        {location.pathname === "/" && (
          <div className="flex items-center justify-between px-4 pt-4 pb-4 bg-[#111118] border-b border-white/5 z-40 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00529B] to-[#FFD700] flex items-center justify-center shadow-lg shadow-[#00529B]/20">
                <span className="text-sm font-black text-white">AST</span>
              </div>
              <div>
                <p className="text-white text-[15px] font-bold leading-tight">Сәлем, {tg?.initDataUnsafe?.user?.first_name || "Оқырман"}!</p>
                <p className="text-[#8B8B9A] text-[10px] font-medium mt-0.5 uppercase tracking-wider">Астана Кітапханалары</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setShowLangMenu(!showLangMenu); setShowNotifs(false); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-[12px] font-semibold"
                >
                  {language}
                  <ChevronDown size={12} className={`text-[#8B8B9A] transition-transform ${showLangMenu ? "rotate-180" : ""}`} />
                </button>
                {showLangMenu && (
                  <div className="absolute right-0 top-full mt-1.5 w-36 bg-[#1E1E2E] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => { setLanguage(lang); setShowLangMenu(false); }}
                        className={`block w-full px-4 py-3 text-left text-[13px] font-medium transition-colors ${lang === language ? "text-[#2AABEE] bg-[#2AABEE]/10" : "text-white hover:bg-white/5"
                          }`}
                      >
                        {lang === "KZ" ? "Қазақша" : lang === "RU" ? "Русский" : "English"}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setShowNotifs(!showNotifs); setShowLangMenu(false); }}
                  className="relative w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10"
                >
                  <Bell size={18} className="text-white" />
                  {notifCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#F43F5E] rounded-full text-[9px] text-white font-bold flex items-center justify-center border-2 border-[#111118]">
                      {notifCount}
                    </span>
                  )}
                </button>
                {showNotifs && (
                  <div className="absolute right-0 top-full mt-1.5 w-72 bg-[#1E1E2E] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-white text-[13px] font-semibold text-center">{t.notifications}</p>
                    </div>
                    <div className="px-6 py-10 text-center">
                      <Bell size={32} className="mx-auto text-[#5A5A6E] mb-3 opacity-20" />
                      <p className="text-[#8B8B9A] text-[13px] font-medium">{t.noResults}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div
          key={location.pathname}
          className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide bg-[#111118]"
          onClick={() => { setShowLangMenu(false); setShowNotifs(false); }}
        >
          <div className="h-full">
            <Outlet />
          </div>
        </div>

        {/* Bottom Navigation - Glass Style */}
        <div className="flex-shrink-0 bg-[#111118]/90 backdrop-blur-xl border-t border-white/5 pb-safe z-40">
          <div className="flex items-center justify-around px-2 py-3">
            {navItems.map(({ path, icon: Icon, label }) => {
              const active = isActive(path);
              return (
                <button
                  key={path}
                  onClick={() => handleNav(path)}
                  className="flex flex-col items-center gap-1.5 py-1 px-3 rounded-xl transition-all"
                >
                  <div className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-300 ${active ? "bg-[#2AABEE]/15 scale-110 shadow-lg shadow-[#2AABEE]/5" : "text-[#5A5A6E]"
                    }`}>
                    <Icon
                      size={22}
                      className={`transition-colors duration-300 ${active ? "text-[#2AABEE]" : "text-[#5A5A6E]"}`}
                      strokeWidth={active ? 2.2 : 2}
                    />
                  </div>
                  <span className={`text-[10px] font-semibold transition-colors duration-300 ${active ? "text-[#2AABEE]" : "text-[#5A5A6E]"}`}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
