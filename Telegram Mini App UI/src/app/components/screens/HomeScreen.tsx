import React, { useState, useEffect } from "react";
import {
  Library, Smartphone, Users, BookOpen, ChevronRight, ArrowRight, Bot, Sparkles, Calendar, Bell, Globe
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router";

const N8N_STATS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-stats';

export function HomeScreen() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [news] = useState<any[]>([
    {
      id: 1,
      title: "Жаңа коворкинг орталығы ашылды!",
      text: "Орталық кітапханада заманауи жабдықтармен жабдықталған жаңа коворкинг орталығы өз есігін ашты. Келіп жұмыс жасаңыз!",
      image: "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=500"
    },
    {
      id: 2,
      title: "Наурыз мерекесіне орай жұмыс кестесі",
      text: "Құрметті оқырмандар, 21-23 наурыз аралығында кітапхана мерекелік кестемен жұмыс жасайды. Толығырақ біліңіз.",
      image: "https://images.unsplash.com/photo-1555529771-835f59fc5efe?w=500"
    }
  ]);

  const [events] = useState<any[]>([
    {
      id: 1,
      title: "Кітап жәрмеңкесі 2026",
      date: "15 Наурыз, 10:00",
      location: "Орталық кітапхана",
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500"
    },
    {
      id: 2,
      title: "Авторлық кеш: Ілияс Есенберлин",
      date: "18 Наурыз, 15:00",
      location: "№1 филиал (Күні)",
      image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500"
    }
  ]);

  const [stats, setStats] = useState({ libraries: "34", autonomous: "20", books: "480K+", members: "304K" });

  // @ts-ignore
  const tg = window.Telegram?.WebApp;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(N8N_STATS_URL, {
          headers: { 'ngrok-skip-browser-warning': 'true' }
        });
        const data = await response.json();
        const item = Array.isArray(data) ? data[0] : data;
        if (item) {
          setStats({
            libraries: item.libraries?.toString() || "34",
            autonomous: item.autonomous?.toString() || "20",
            books: item.books?.toString() || "480K+",
            members: item.members?.toString() || "304K"
          });
        }
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="pb-24 bg-[#0A0A0F] min-h-screen font-sans">
      <div className="pt-4"></div>

      {/* Stats Section */}
      <div className="px-5 mt-6 grid grid-cols-2 gap-4">
        <MinimalStat icon={Library} value={stats.libraries} label={t.totalLibraries} color="#00529B" />
        <MinimalStat icon={Smartphone} value={stats.autonomous} label={t.totalAutonomous} color="#10B981" />
        <MinimalStat icon={BookOpen} value={stats.books} label={t.totalBooks} color="#F59E0B" />
        <MinimalStat icon={Users} value={stats.members} label={t.totalMembers} color="#A855F7" />
      </div>

      {/* Main Actions */}
      <div className="px-5 mt-8 grid grid-cols-1 gap-4">
        <ActionCard
          title="Электронды кітапхана"
          desc=""
          icon={BookOpen}
          onClick={() => navigate("/e-library")}
          color="#00529B"
        />
        <ActionCard
          title="Айым AI Көмекші"
          desc="Кітап іздеудегі ақылды серіктес"
          icon={Sparkles}
          onClick={() => navigate("/ai-chat")}
          color="#A855F7"
        />
      </div>

      {/* News Section */}
      <div className="px-5 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-[17px] font-bold uppercase tracking-tight">Жаңалықтар</h2>
          <button className="flex items-center gap-1.5 text-[#5A5A6E] text-[12px] font-bold hover:text-[#00529B] transition-all">
            <span>Барлығы</span>
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-6">
          {news.map(item => (
            <div key={item.id} className="rounded-[32px] overflow-hidden bg-[#1A1A27] border border-white/5 shadow-xl group">
              <div className="aspect-[16/9] w-full relative overflow-hidden">
                <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A27] via-transparent to-transparent opacity-60" />
              </div>
              <div className="p-6">
                <h3 className="text-white text-[16px] font-bold leading-tight mb-2">{item.title}</h3>
                <p className="text-[#8B8B9A] text-[13px] leading-relaxed line-clamp-2">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Events Section */}
      <div className="px-5 mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-[17px] font-bold uppercase tracking-tight">Іс-шаралар</h2>
          <button className="flex items-center gap-1.5 text-[#5A5A6E] text-[12px] font-bold hover:text-[#00529B] transition-all">
            <span>Барлығы</span>
            <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-6">
          {events.map(event => (
            <div key={event.id} className="rounded-[32px] overflow-hidden bg-[#1A1A27] border border-white/5 shadow-xl group">
              <div className="aspect-[16/9] w-full relative overflow-hidden">
                <img src={event.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A27] via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-2">
                  <Calendar size={12} className="text-[#A855F7]" />
                  <span className="text-white text-[11px] font-bold">{event.date}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-white text-[16px] font-bold leading-tight mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-[#5A5A6E] mb-5">
                  <Globe size={12} className="text-[#00529B]" />
                  <span className="text-[12px] font-medium">{event.location}</span>
                </div>
                <button
                  onClick={() => { tg?.HapticFeedback?.notificationOccurred('success'); }}
                  className="w-full py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white text-[13px] font-bold flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-white/10"
                >
                  <Bell size={14} className="text-[#F59E0B]" />
                  Еске салу
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MinimalStat({ icon: Icon, value, label, color }: any) {
  return (
    <div className="bg-[#1A1A27] rounded-3xl p-5 border border-white/5 shadow-xl flex flex-col items-center text-center group">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:bg-white/10 transition-colors">
        <Icon size={20} style={{ color }} />
      </div>
      <span className="text-white text-2xl font-bold tracking-tighter">{value}</span>
      <span className="text-[#8B8B9A] text-[11px] uppercase font-bold tracking-widest mt-1 whitespace-nowrap">{label}</span>
    </div>
  );
}

function ActionCard({ title, desc, icon: Icon, onClick, color }: any) {
  return (
    <div
      onClick={onClick}
      className="p-6 rounded-[24px] bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-all flex items-center gap-5 active:scale-98 cursor-pointer group"
    >
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all">
        <Icon size={24} style={{ color }} />
      </div>
      <div className="flex-1">
        <h3 className="text-white text-lg font-bold tracking-tight">{title}</h3>
        {desc && <p className="text-white/40 text-[12px] font-medium leading-tight mt-0.5">{desc}</p>}
      </div>
      <ArrowRight size={20} className="text-white/10 group-hover:text-white/40 group-hover:translate-x-1 transition-all" />
    </div>
  );
}
