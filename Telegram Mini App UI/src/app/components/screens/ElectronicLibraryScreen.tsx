import React, { useState } from "react";
import { ChevronLeft, Search, BookOpen, Download, Play, Clock, Star, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router";

interface EBook {
    id: string;
    title: string;
    author: string;
    cover: string;
    category: string;
    rating: number;
    size: string;
    progress?: number;
}

export function ElectronicLibraryScreen() {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const ebooks: EBook[] = [
        { id: "1", title: "Abai Joly", author: "Mukhtar Auezov", cover: "https://picsum.photos/seed/abai/300/450", category: "Literature", rating: 4.9, size: "4.2 MB", progress: 65 },
        { id: "2", title: "Astrophysics", author: "Neil deGrasse Tyson", cover: "https://picsum.photos/seed/astro/300/450", category: "Science", rating: 4.8, size: "12 MB", progress: 12 },
        { id: "3", title: "National Geographic", author: "NG Team", cover: "https://picsum.photos/seed/natgeo/300/450", category: "Magazine", rating: 4.7, size: "25 MB" },
        { id: "4", title: "The Art of War", author: "Sun Tzu", cover: "https://picsum.photos/seed/war/300/450", category: "History", rating: 4.6, size: "1.5 MB" },
    ];

    const categories = ["All", "Literature", "Science", "History", "Magazine", "Art"];

    const filteredBooks = ebooks.filter(book =>
        (activeCategory === "All" || book.category === activeCategory) &&
        (book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    // @ts-ignore
    const tg = window.Telegram?.WebApp;

    return (
        <div className="flex flex-col min-h-screen bg-[#111118] text-white font-sans">
            {/* Header */}
            <div className="px-5 pt-8 pb-4">
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); navigate(-1); }}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h1 className="text-[17px] font-bold flex-1 text-center pr-10">{t.electronicLibrary}</h1>
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A6E]" size={18} />
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#1A1A27] border border-white/8 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-[#2AABEE]/40 transition-all font-medium text-sm placeholder-[#5A5A6E]"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-5 pb-32">
                <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 -mx-1 px-1 mt-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => { setActiveCategory(cat); tg?.HapticFeedback?.impactOccurred('light'); }}
                            className={`px-5 py-2.5 rounded-xl text-[12px] font-semibold transition-all border ${activeCategory === cat
                                ? "bg-[#2AABEE] border-[#2AABEE] text-white shadow-lg shadow-[#2AABEE]/10"
                                : "bg-white/5 border-white/5 text-[#8B8B9A]"
                                }`}
                        >
                            {cat === "All" ? "Барлығы" : cat}
                        </button>
                    ))}
                </div>

                {/* Continue */}
                {activeCategory === "All" && !searchQuery && (
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A6E]">{t.continueReading}</h2>
                            <ArrowRight size={14} className="text-[#2AABEE]" />
                        </div>
                        <div className="p-5 rounded-3xl bg-[#1A1A27] border border-white/5 shadow-lg active:scale-98 transition-all">
                            <div className="flex gap-5">
                                <div className="w-20 h-28 rounded-xl overflow-hidden shadow-lg flex-shrink-0">
                                    <img src={ebooks[0].cover} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-center">
                                    <h3 className="text-white text-[15px] font-bold mb-1">{ebooks[0].title}</h3>
                                    <p className="text-[#8B8B9A] text-[12px] font-medium mb-3">{ebooks[0].author}</p>
                                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-2">
                                        <div className="h-full bg-[#2AABEE] rounded-full" style={{ width: '65%' }} />
                                    </div>
                                    <span className="text-[10px] font-bold text-[#2AABEE]">65% COMPLETE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Grid */}
                <div className="grid grid-cols-2 gap-5">
                    {filteredBooks.map(book => (
                        <div key={book.id} onClick={() => tg?.HapticFeedback?.impactOccurred('light')} className="flex flex-col">
                            <div className="relative aspect-[3/4.5] rounded-3xl overflow-hidden mb-3 shadow-lg border border-white/5 bg-[#1A1A27]">
                                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1">
                                    <Star size={10} className="text-[#2AABEE]" fill="currentColor" />
                                    <span className="text-[10px] font-bold">{book.rating}</span>
                                </div>
                            </div>
                            <h4 className="text-white text-[13px] font-bold truncate leading-tight px-1">{book.title}</h4>
                            <p className="text-[#5A5A6E] text-[11px] font-medium mt-1 px-1">{book.size}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats Overlay */}
            <div className="fixed bottom-8 left-5 right-5 z-50">
                <div className="p-4 rounded-3xl bg-[#1A1A27]/90 backdrop-blur-xl border border-white/10 flex items-center justify-between shadow-2xl">
                    <div className="flex items-center gap-3 ml-1">
                        <div className="w-10 h-10 rounded-xl bg-[#2AABEE]/15 flex items-center justify-center">
                            <Clock size={18} className="text-[#2AABEE]" />
                        </div>
                        <div>
                            <p className="text-white text-[13px] font-bold leading-none">12.5 САҒАТ</p>
                            <p className="text-[#5A5A6E] text-[9px] font-bold uppercase tracking-widest mt-1">ОҚУ УАҚЫТЫ</p>
                        </div>
                    </div>
                    <button className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-black shadow-lg">
                        <Download size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}
