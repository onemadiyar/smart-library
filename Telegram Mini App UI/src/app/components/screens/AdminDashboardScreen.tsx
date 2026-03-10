import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { BookPlus, Megaphone, Bell, LogOut, ChevronLeft, Save, Trash2, LayoutDashboard, Search, X, MapPin, Smartphone, Library, Clock, Phone, Type, Edit3, Plus, ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const N8N_ADMIN_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/admin-actions';

const ADMIN_LANG = {
    books: "Кітап қоры",
    libraries: "Кітапханалар",
    autonomous_points: "Автономды бекеттер",
    events: "Іс-шаралар",
    notices: "Хабарландырулар",
    addNew: "Жаңадан қосу",
    editItem: "Өзгерту",
    save: "Сақтау",
    delete: "Өшіру",
    search: "Іздеу...",
    total: "БАРЛЫҒЫ",
    noResults: "Мәлімет табылмады",
    logout: "Шығу",
    system: "Кітапхана жүйесі",
    title: "Аты / Тақырыбы",
    author: "Авторы",
    genre: "Жанры",
    language: "Тілі",
    cover: "Сурет сілтемесі",
    description: "Сипаттамасы",
    address: "Мекен-жайы",
    district: "Аудан",
    hours: "Жұмыс уақыты",
    phone: "Телефон",
    date: "Күні",
    type: "Түрі",
    message: "Хабарлама",
    saving: "Сақталуда...",
    deleting: "Өшірілуде...",
    saved: "Сәтті сақталды!",
    deleted: "Сәтті өшірілді!",
    error: "Қате орын алды",
    cancel: "Болдырмау",
    year: "Жылы"
};

export function AdminDashboardScreen() {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"books" | "libraries" | "autonomous_points" | "events" | "notices">("books");
    const [status, setStatus] = useState({ loading: false, msg: "" });
    const [dataList, setDataList] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    // FORM STATES
    const [bookData, setBookData] = useState({ title: "", author: "", genre: "Fiction", cover: "", year: "2024", language: "KZ", description: "" });
    const [libraryData, setLibraryData] = useState({ name: "", address: "", hours: "09:00-20:00", phone: "+7", image: "", district: "Алмалы ауданы", open: true });
    const [autoData, setAutoData] = useState({ name: "", address: "", image: "", district: "Алмалы ауданы", open: true });
    const [eventData, setEventData] = useState({ title: "", description: "", date: "", type: "meetup", color: "#2AABEE", bg: "#0d2535" });
    const [notifData, setNotifData] = useState({ title: "", message: "" });

    // Authentication check
    useEffect(() => {
        const isAuth = localStorage.getItem("admin_auth");
        if (!isAuth) navigate("/admin");
    }, [navigate]);

    const fetchData = async () => {
        try {
            const res = await fetch(N8N_ADMIN_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "true"
                },
                body: JSON.stringify({ action: "fetch", type: activeTab })
            });
            const data = await res.json();
            setDataList(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Fetch error:", e);
            setDataList([]);
        }
    };

    useEffect(() => {
        fetchData();
        resetForm();
    }, [activeTab]);

    const resetForm = () => {
        setEditingId(null);
        setBookData({ title: "", author: "", genre: "Fiction", cover: "", year: "2024", language: "KZ", description: "" });
        setLibraryData({ name: "", address: "", hours: "09:00-20:00", phone: "+7", image: "", district: "Алмалы ауданы", open: true });
        setAutoData({ name: "", address: "", image: "", district: "Алмалы ауданы", open: true });
        setEventData({ title: "", description: "", date: "", type: "meetup", color: "#2AABEE", bg: "#0d2535" });
        setNotifData({ title: "", message: "" });
    };

    const startEdit = (item: any) => {
        setEditingId(item.id);
        if (activeTab === "books") setBookData({ ...item });
        if (activeTab === "libraries") setLibraryData({ ...item });
        if (activeTab === "autonomous_points") setAutoData({ ...item });
        if (activeTab === "events") setEventData({ ...item });
        if (activeTab === "notices") setNotifData({ ...item });
        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const logout = () => {
        localStorage.removeItem("admin_auth");
        navigate("/admin");
    };

    const handleAction = async (action: "save" | "delete", type: string, data: any) => {
        setStatus({ loading: true, msg: action === "save" ? ADMIN_LANG.saving : ADMIN_LANG.deleting });
        try {
            const response = await fetch(N8N_ADMIN_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "ngrok-skip-browser-warning": "true"
                },
                body: JSON.stringify({
                    type,
                    action,
                    data: action === "save" && editingId ? { ...data, id: editingId } : data
                })
            });

            if (response.ok) {
                setStatus({ loading: false, msg: action === "save" ? ADMIN_LANG.saved : ADMIN_LANG.deleted });
                if (action === "save") resetForm();
                fetchData();
            } else {
                setStatus({ loading: false, msg: ADMIN_LANG.error });
            }
        } catch (err) {
            console.error("Action error:", err);
            setStatus({ loading: false, msg: ADMIN_LANG.error });
        }
        setTimeout(() => setStatus(p => ({ ...p, msg: "" })), 3000);
    };

    const filteredList = dataList.filter(item =>
        (item.title || item.name || item.message || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex min-h-screen bg-[#0A0A0F] font-sans">
            {/* Sidebar */}
            <div className="w-72 bg-[#111118] border-r border-white/5 flex flex-col h-screen fixed top-0 left-0 z-50">
                <div className="p-8 border-b border-white/5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2AABEE] to-[#A855F7] flex items-center justify-center text-white shadow-lg">
                        <LayoutDashboard size={20} />
                    </div>
                    <div>
                        <h1 className="text-white text-[15px] font-black tracking-tight leading-none uppercase">Admin</h1>
                        <p className="text-[#5A5A6E] text-[10px] font-bold mt-1 uppercase tracking-widest leading-none">{ADMIN_LANG.system}</p>
                    </div>
                </div>

                <div className="p-4 flex-1 space-y-1 overflow-y-auto scrollbar-hide">
                    {[
                        { id: "books", label: ADMIN_LANG.books, icon: BookPlus, color: "#2AABEE" },
                        { id: "libraries", label: ADMIN_LANG.libraries, icon: Library, color: "#10B981" },
                        { id: "autonomous_points", label: ADMIN_LANG.autonomous_points, icon: Smartphone, color: "#F59E0B" },
                        { id: "events", label: ADMIN_LANG.events, icon: Megaphone, color: "#A855F7" },
                        { id: "notices", label: ADMIN_LANG.notices, icon: Bell, color: "#F43F5E" },
                    ].map((tab) => {
                        const Icon = tab.icon;
                        const isSelected = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all
                                    ${isSelected
                                        ? "bg-white text-black font-bold shadow-xl shadow-white/5 scale-[1.02]"
                                        : "text-[#5A5A6E] font-semibold hover:text-white hover:bg-white/5"}`}
                            >
                                <Icon size={18} style={{ color: isSelected ? "black" : tab.color }} />
                                <span className="text-[13px]">{tab.label}</span>
                                {isSelected && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-black/50" />}
                            </button>
                        );
                    })}
                </div>

                <div className="p-4 border-t border-white/5">
                    <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[#F43F5E] font-bold hover:bg-[#F43F5E]/10 transition-all">
                        <LogOut size={18} />
                        <span className="text-[13px] font-black uppercase tracking-widest leading-none">{ADMIN_LANG.logout}</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 ml-72">
                {/* Top Header */}
                <div className="h-20 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-10 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button onClick={() => navigate("/")} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#8B8B9A] hover:text-white transition-all">
                            <ChevronLeft size={20} />
                        </button>
                        <h2 className="text-white font-black text-lg uppercase tracking-tight">
                            {ADMIN_LANG[activeTab as keyof typeof ADMIN_LANG]}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="h-10 px-4 rounded-xl bg-[#111118] flex items-center gap-3 border border-white/5 min-w-[300px] shadow-inner">
                            <Search size={16} className="text-[#3D3D4D]" />
                            <input
                                type="text"
                                placeholder={ADMIN_LANG.search}
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="bg-transparent border-none outline-none text-sm text-white w-full font-medium"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-10 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* LEFT: FORM SECTION */}
                        <div className="bg-[#111118] rounded-[40px] p-8 border border-white/5 shadow-2xl h-fit sticky top-28">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-white text-lg font-black uppercase tracking-tight">
                                    {editingId ? ADMIN_LANG.editItem : ADMIN_LANG.addNew}
                                </h3>
                                {editingId && (
                                    <button onClick={resetForm} className="text-[10px] font-black uppercase tracking-widest text-[#5A5A6E] hover:text-white border border-white/5 px-3 py-1.5 rounded-lg active:scale-95 transition-all">
                                        {ADMIN_LANG.cancel}
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4">
                                {activeTab === "books" && (
                                    <>
                                        <AdminInput label={ADMIN_LANG.title} value={bookData.title} onChange={v => setBookData({ ...bookData, title: v })} />
                                        <AdminInput label={ADMIN_LANG.author} value={bookData.author} onChange={v => setBookData({ ...bookData, author: v })} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <AdminSelect label={ADMIN_LANG.genre} value={bookData.genre} options={["Fiction", "Science", "Children", "Fantasy", "Poetry"]} onChange={v => setBookData({ ...bookData, genre: v })} />
                                            <AdminSelect label={ADMIN_LANG.language} value={bookData.language} options={["KZ", "RU", "EN"]} onChange={v => setBookData({ ...bookData, language: v })} />
                                        </div>
                                        <AdminInput label={ADMIN_LANG.year} value={bookData.year} onChange={v => setBookData({ ...bookData, year: v })} />
                                        <AdminInput label={ADMIN_LANG.cover} value={bookData.cover} onChange={v => setBookData({ ...bookData, cover: v })} />
                                        <AdminTextarea label={ADMIN_LANG.description} value={bookData.description} onChange={v => setBookData({ ...bookData, description: v })} />
                                    </>
                                )}

                                {(activeTab === "libraries" || activeTab === "autonomous_points") && (
                                    <>
                                        <AdminInput label={ADMIN_LANG.title} value={(activeTab === "libraries" ? libraryData : autoData).name} onChange={v => activeTab === "libraries" ? setLibraryData({ ...libraryData, name: v }) : setAutoData({ ...autoData, name: v })} />
                                        <AdminInput label={ADMIN_LANG.address} value={(activeTab === "libraries" ? libraryData : autoData).address} onChange={v => activeTab === "libraries" ? setLibraryData({ ...libraryData, address: v }) : setAutoData({ ...autoData, address: v })} />
                                        <AdminSelect label={ADMIN_LANG.district} value={(activeTab === "libraries" ? libraryData : autoData).district} options={["Алмалы ауданы", "Алатау ауданы", "Бостандық ауданы", "Медеу ауданы", "Наурызбай ауданы", "Түрксіб ауданы", "Жетісу ауданы", "Әуезов ауданы"]} onChange={v => activeTab === "libraries" ? setLibraryData({ ...libraryData, district: v }) : setAutoData({ ...autoData, district: v })} />
                                        <AdminInput label={ADMIN_LANG.cover} value={(activeTab === "libraries" ? libraryData : autoData).image} onChange={v => activeTab === "libraries" ? setLibraryData({ ...libraryData, image: v }) : setAutoData({ ...autoData, image: v })} />
                                        {activeTab === "libraries" && (
                                            <>
                                                <AdminInput label={ADMIN_LANG.hours} value={libraryData.hours} onChange={v => setLibraryData({ ...libraryData, hours: v })} />
                                                <AdminInput label={ADMIN_LANG.phone} value={libraryData.phone} onChange={v => setLibraryData({ ...libraryData, phone: v })} />
                                            </>
                                        )}
                                    </>
                                )}

                                {activeTab === "events" && (
                                    <>
                                        <AdminInput label={ADMIN_LANG.title} value={eventData.title} onChange={v => setEventData({ ...eventData, title: v })} />
                                        <AdminTextarea label={ADMIN_LANG.description} value={eventData.description} onChange={v => setEventData({ ...eventData, description: v })} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <AdminInput label={ADMIN_LANG.date} type="date" value={eventData.date} onChange={v => setEventData({ ...eventData, date: v })} />
                                            <AdminSelect label={ADMIN_LANG.type} value={eventData.type} options={["meetup", "kids", "workshop"]} onChange={v => setEventData({ ...eventData, type: v })} />
                                        </div>
                                    </>
                                )}

                                {activeTab === "notices" && (
                                    <>
                                        <AdminInput label={ADMIN_LANG.title} value={notifData.title} onChange={v => setNotifData({ ...notifData, title: v })} />
                                        <AdminTextarea label={ADMIN_LANG.message} value={notifData.message} onChange={v => setNotifData({ ...notifData, message: v })} />
                                    </>
                                )}

                                <button
                                    onClick={() => handleAction("save", activeTab, activeTab === "books" ? bookData : activeTab === "libraries" ? libraryData : activeTab === "autonomous_points" ? autoData : activeTab === "events" ? eventData : notifData)}
                                    disabled={status.loading}
                                    className="w-full py-4.5 bg-white text-black font-black uppercase tracking-widest rounded-2xl mt-6 flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl disabled:opacity-50 text-[13px]"
                                >
                                    {editingId ? <Save size={18} /> : <Plus size={20} />}
                                    {editingId ? ADMIN_LANG.save : ADMIN_LANG.addNew}
                                </button>
                            </div>
                        </div>

                        {/* RIGHT: LIST SECTION */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-[#3D3D4D] text-[10px] font-black uppercase tracking-[0.2em]">
                                    Тізім / {activeTab.toUpperCase()}
                                </h3>
                                <div className="px-4 py-1.5 rounded-full bg-[#111118] border border-white/5 text-[#8B8B9A] text-[10px] font-black uppercase tracking-widest shadow-lg">
                                    {filteredList.length} ITEMS
                                </div>
                            </div>

                            <div className="space-y-3.5">
                                {filteredList.length === 0 ? (
                                    <div className="py-24 text-center bg-[#111118]/50 rounded-[40px] border border-dashed border-white/5 shadow-inner">
                                        <Search size={32} className="mx-auto text-[#3D3D4D] mb-4 opacity-30" />
                                        <p className="text-[#5A5A6E] text-[12px] font-black uppercase tracking-widest">{ADMIN_LANG.noResults}</p>
                                    </div>
                                ) : (
                                    filteredList.map((item, idx) => (
                                        <div key={item.id || idx} className="p-4 rounded-[28px] bg-[#111118] border border-white/5 flex items-center gap-5 group hover:border-[#2AABEE]/30 transition-all shadow-xl relative overflow-hidden">
                                            <div className="absolute top-0 left-0 w-1 h-full bg-[#2AABEE] opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="w-14 h-16 rounded-xl bg-[#0A0A0F] flex-shrink-0 overflow-hidden flex items-center justify-center border border-white/5">
                                                {(item.cover || item.image) ? (
                                                    <img src={item.cover || item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                ) : (
                                                    activeTab === "books" ? <BookPlus className="text-[#3D3D4D]" /> : <Library className="text-[#3D3D4D]" />
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white text-[15px] font-bold truncate leading-tight">{item.title || item.name || (item.message && item.message.slice(0, 30))}</p>
                                                <p className="text-[#5A5A6E] text-[10px] font-black uppercase tracking-[0.15em] mt-1.5 truncate">
                                                    {item.author || item.district || item.date || "Хабарландыру"}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2.5 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                <button
                                                    onClick={() => startEdit(item)}
                                                    className="w-10 h-10 rounded-xl bg-white/5 text-[#5A5A6E] hover:text-[#2AABEE] hover:bg-[#2AABEE]/10 flex items-center justify-center transition-all border border-white/5"
                                                >
                                                    <Edit3 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleAction("delete", activeTab, { id: item.id })}
                                                    className="w-10 h-10 rounded-xl bg-white/5 text-[#5A5A6E] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10 flex items-center justify-center transition-all border border-white/5"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {status.msg && (
                    <div className="fixed bottom-10 right-10 bg-white text-black px-8 py-5 rounded-[24px] text-center font-black uppercase tracking-widest shadow-2xl z-50 animate-in slide-in-from-right-10 border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        {status.msg}
                    </div>
                )}
            </div>
        </div>
    );
}

// HELPER COMPONENTS
function AdminInput({ label, value, onChange, type = "text" }: { label: string, value: string, onChange: (v: string) => void, type?: string }) {
    return (
        <div className="space-y-1.5 text-left">
            <label className="text-[10px] text-[#5A5A6E] font-black uppercase tracking-[0.2em] ml-2">{label}</label>
            <input
                type={type}
                className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-[14px] outline-none focus:bg-black focus:border-[#2AABEE]/30 transition-all font-medium shadow-inner"
                value={value || ""}
                onChange={e => onChange(e.target.value)}
                placeholder="..."
            />
        </div>
    );
}

function AdminSelect({ label, value, options, onChange }: { label: string, value: string, options: string[], onChange: (v: string) => void }) {
    return (
        <div className="space-y-1.5 text-left">
            <label className="text-[10px] text-[#5A5A6E] font-black uppercase tracking-[0.2em] ml-2">{label}</label>
            <div className="relative">
                <select
                    className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-[14px] outline-none focus:bg-black focus:border-[#2AABEE]/30 transition-all appearance-none font-medium shadow-inner"
                    value={value || ""}
                    onChange={e => onChange(e.target.value)}
                >
                    {options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3D3D4D] pointer-events-none">
                    <ChevronDown size={16} />
                </div>
            </div>
        </div>
    );
}

function AdminTextarea({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
    return (
        <div className="space-y-1.5 text-left">
            <label className="text-[10px] text-[#5A5A6E] font-black uppercase tracking-[0.2em] ml-2">{label}</label>
            <textarea
                rows={4}
                className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-[14px] outline-none focus:bg-black focus:border-[#2AABEE]/30 transition-all resize-none font-medium shadow-inner"
                value={value || ""}
                onChange={e => onChange(e.target.value)}
                placeholder="..."
            />
        </div>
    );
}
