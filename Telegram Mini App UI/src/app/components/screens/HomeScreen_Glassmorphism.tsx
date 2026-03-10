import React, { useState, useEffect } from "react";
import {
    ChevronRight, Calendar, MapPin, Users, BookOpen, X,
    Library, Smartphone, Cpu, ArrowRight, Bot, Sparkles,
    BookPlus, Search, Star
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router";

const genreColors: Record<string, string> = {
    Fiction: "#2AABEE",
    Science: "#10B981",
    Children: "#F59E0B",
    Fantasy: "#A855F7",
    Poetry: "#F43F5E",
};

const N8N_NEW_BOOKS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-new-books';
const N8N_EVENTS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-events';
const N8N_STATS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-stats';
const N8N_NOTICES_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-notices';

export function HomeScreen() {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [alertDismissed, setAlertDismissed] = useState(false);
    const [newBooks, setNewBooks] = useState<any[]>([]);
    const [events, setEvents] = useState<any[]>([]);
    const [notices, setNotices] = useState<any[]>([]);
    const [stats, setStats] = useState({ libraries: "32", autonomous: "32", books: "480K+", members: "304K" });
    const [isLoadingBooks, setIsLoadingBooks] = useState(true);
    const [isLoadingEvents, setIsLoadingEvents] = useState(true);

    // @ts-ignore
    const tg = window.Telegram?.WebApp;
    const user = tg?.initDataUnsafe?.user;
    const firstName = user?.first_name || "Оқырман";

    useEffect(() => {
        fetchNewBooks();
        fetchEvents();
        fetchStats();
        fetchNotices();
    }, []);

    const fetchNewBooks = async () => {
        try {
            const response = await fetch(N8N_NEW_BOOKS_URL, {
                headers: { 'ngrok-skip-browser-warning': 'true' }
            });
            const data = await response.json();
            setNewBooks(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch new books:", err);
        } finally {
            setIsLoadingBooks(false);
        }
    };

    const fetchEvents = async () => {
        try {
            const response = await fetch(N8N_EVENTS_URL, {
                headers: { 'ngrok-skip-browser-warning': 'true' }
            });
            const data = await response.json();
            setEvents(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch events:", err);
        } finally {
            setIsLoadingEvents(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch(N8N_STATS_URL, {
                headers: { 'ngrok-skip-browser-warning': 'true' }
            });
            const data = await response.json();
            const item = Array.isArray(data) ? data[0] : data;
            if (item) {
                setStats({
                    libraries: item.libraries?.toString() || "32",
                    autonomous: item.autonomous?.toString() || "32",
                    books: item.books?.toString() || "480K+",
                    members: item.members?.toString() || "304K"
                });
            }
        } catch (err) {
            console.error("Failed to fetch stats:", err);
        }
    };

    const fetchNotices = async () => {
        try {
            const response = await fetch(N8N_NOTICES_URL, {
                headers: { 'ngrok-skip-browser-warning': 'true' }
            });
            const data = await response.json();
            setNotices(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch notices:", err);
        }
    };

    return (
        <div className="pb-24 bg-[#0A0A0F] min-h-screen font-sans">
            {/* Search Header - Minimalist Style */}
            <div className="px-5 pt-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-white text-3xl font-bold tracking-tight">
                            Сәлем, <span className="text-[#2AABEE]">{firstName}</span>
                        </h1>
                        <p className="text-white/40 text-[13px] mt-1 font-medium">{t.libraryNetwork}</p>
                    </div>
                    <button
                        onClick={() => navigate("/profile")}
                        className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md"
                    >
                        <Users size={20} className="text-white" />
                    </button>
                </div>

                {/* Global Minimalist Search Bar */}
                <div
                    onClick={() => navigate("/search")}
                    className="w-full bg-white/5 border border-white/10 h-14 rounded-2xl flex items-center px-5 gap-4 group active:scale-98 transition-all"
                >
                    <Search size={20} className="text-white/30" />
                    <span className="text-white/30 text-sm font-medium">{t.searchPlaceholder}</span>
                </div>
            </div>

            {/* Stats - Minimalist Row */}
            <div className="px-5 mt-10 overflow-x-auto scroller-hide">
                <div className="flex gap-4">
                    <MinimalStat value={stats.libraries} label={t.totalLibraries} />
                    <MinimalStat value={stats.autonomous} label={t.totalAutonomous} />
                    <MinimalStat value={stats.books} label={t.totalBooks} />
                    <MinimalStat value={stats.members} label={t.totalMembers} />
                </div>
            </div>

            {/* Main Actions - Minimalist Cards */}
            <div className="px-5 mt-12 grid grid-cols-1 gap-4">
                <ActionCard
                    title="Электронды кітапхана"
                    desc="480К астам сандық басылымдар"
                    icon={BookOpen}
                    onClick={() => navigate("/e-library")}
                    color="#2AABEE"
                />
                <ActionCard
                    title="Айым AI Көмекші"
                    desc="Кітап іздеудегі ақылды серіктес"
                    icon={Sparkles}
                    onClick={() => navigate("/ai-chat")}
                    color="#A855F7"
                />
            </div>

            {/* New Arrivals - Minimalist Slider */}
            <div className="mt-12">
                <div className="px-5 flex items-center justify-between mb-6">
                    <h2 className="text-white text-xl font-bold">{t.newArrivals}</h2>
                    <ChevronRight size={20} className="text-white/20" />
                </div>

                <div className="flex gap-6 overflow-x-auto pb-4 px-5 scrollbar-hide snap-x">
                    {isLoadingBooks ? (
                        [1, 2, 3].map(i => <div key={i} className="min-w-[160px] h-64 bg-white/5 rounded-2xl animate-pulse" />)
                    ) : (
                        newBooks.map((book) => (
                            <div
                                key={book.id}
                                onClick={() => navigate(`/book/${book.id}`, { state: { book } })}
                                className="min-w-[160px] snap-start"
                            >
                                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-white/5">
                                    <img src={book.cover} alt={book.title} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500" />
                                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-bold text-white/80">
                                        {book.language}
                                    </div>
                                </div>
                                <h3 className="text-white text-[14px] font-semibold truncate uppercase tracking-tight">{book.title}</h3>
                                <p className="text-white/40 text-[11px] font-medium truncate mt-0.5">{book.author}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

// MINIMALIST HELPERS
function MinimalStat({ value, label }: any) {
    return (
        <div className="flex flex-col min-w-fit pr-8 border-r border-white/5 last:border-0">
            <span className="text-white text-2xl font-bold tracking-tighter">{value}</span>
            <span className="text-white/30 text-[11px] uppercase font-bold tracking-widest mt-1 whitespace-nowrap">{label}</span>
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
                <p className="text-white/40 text-[12px] font-medium leading-tight mt-0.5">{desc}</p>
            </div>
            <ArrowRight size={20} className="text-white/10 group-hover:text-white/40 group-hover:translate-x-1 transition-all" />
        </div>
    );
}
