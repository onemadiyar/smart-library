import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { ChevronLeft, Share2, MapPin, MessageSquare, Star, User, Bookmark, X, Clock, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const N8N_BOOK_DETAILS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/book-search';

export function BookDetailScreen() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, language } = useLanguage();
    const [book, setBook] = useState<any>(null);
    const [branches, setBranches] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    // @ts-ignore
    const tg = window.Telegram?.WebApp;

    const [showReservation, setShowReservation] = useState(false);
    const [selectedLibrary, setSelectedLibrary] = useState<any>(null);
    const [reservationForm, setReservationForm] = useState({ ticket: "", date: "" });
    const [reviews, setReviews] = useState<any[]>([]);

    const [showReviewForm, setShowReviewForm] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [toast, setToast] = useState("");
    const [userRating, setUserRating] = useState(0);
    const [reviewText, setReviewText] = useState("");

    useEffect(() => {
        const fetchBookDetails = async () => {
            if (!id) return;
            if (!book) setLoading(true);

            try {
                const queryTerm = decodeURIComponent(id);
                const response = await fetch(N8N_BOOK_DETAILS_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'ngrok-skip-browser-warning': 'true'
                    },
                    body: JSON.stringify({
                        query: queryTerm,
                        ui_language: language
                    })
                });

                if (!response.ok) throw new Error('Network response was not ok');
                const data = await response.json();

                let results = [];
                if (Array.isArray(data)) results = data;
                else if (data.books) results = data.books;
                else if (data.data) results = data.data;
                else if (typeof data === 'object' && data !== null) results = [data];

                if (results.length > 0) {
                    const rawBook = results[0];
                    setBook({
                        id: rawBook.id,
                        title: rawBook.title,
                        author: rawBook.author,
                        year: rawBook.year,
                        genre: rawBook.genre,
                        language: rawBook.language,
                        cover: rawBook.cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=400&auto=format&fit=crop'
                    });

                    const branchList = results.map((r: any) => ({
                        name: r.branch_display_name || r.name || r.branch || "Library",
                        address: r.branch_address || r.address || "",
                        available: r.available !== false
                    }));
                    setBranches(branchList);
                }
            } catch (err) {
                console.error("❌ Failed to fetch book:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookDetails();
    }, [id, language]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#111118]">
                <div className="w-10 h-10 border-4 border-[#2AABEE] border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-[#8B8B9A] text-[13px] font-medium">Жүктелуде...</p>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#111118] px-10 text-center">
                <X size={48} className="text-[#5A5A6E] mb-4 opacity-20" />
                <h2 className="text-white text-xl font-bold mb-2">Табылмады</h2>
                <button onClick={() => navigate(-1)} className="text-[#2AABEE] text-sm font-semibold">Артқа</button>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#111118] font-sans">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-5 flex items-center justify-between z-50">
                <button
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); navigate(-1); }}
                    className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            setIsSaved(!isSaved);
                            setToast(isSaved ? t.removedFromList : t.savedToList);
                            tg?.HapticFeedback?.notificationOccurred('success');
                            setTimeout(() => setToast(""), 2000);
                        }}
                        className={`w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${isSaved ? "bg-[#2AABEE] text-white" : "bg-black/30 text-white"}`}
                    >
                        <Bookmark size={18} className={isSaved ? "fill-white" : ""} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white">
                        <Share2 size={18} />
                    </button>
                </div>
            </div>

            {/* Background Image Hero */}
            <div className="relative h-[440px] w-full overflow-hidden">
                <img src={book.cover} alt="" className="w-full h-full object-cover scale-110 blur-2xl opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#111118]/60 to-[#111118]" />
                <div className="absolute inset-0 flex items-center justify-center pt-12">
                    <div className="w-[180px] aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>

            {/* Post Hero Info */}
            <div className="px-5 -mt-10 relative z-10 pb-24">
                <div className="text-center mb-8">
                    <h1 className="text-white text-2xl font-bold leading-tight mb-2">{book.title}</h1>
                    <p className="text-[#8B8B9A] text-[15px] font-medium">{book.author}</p>
                </div>

                {/* Info Pills */}
                <div className="flex items-center justify-between py-5 border-y border-white/5 mb-8">
                    <div className="flex flex-col items-center flex-1 border-r border-white/5">
                        <span className="text-[#5A5A6E] text-[10px] font-bold uppercase mb-1">{t.yearStat}</span>
                        <span className="text-white text-[14px] font-bold">{book.year || '2024'}</span>
                    </div>
                    <div className="flex flex-col items-center flex-1 border-r border-white/5">
                        <span className="text-[#5A5A6E] text-[10px] font-bold uppercase mb-1">{t.filterLanguage}</span>
                        <span className="text-white text-[14px] font-bold">{book.language || 'KZ'}</span>
                    </div>
                    <div className="flex flex-col items-center flex-1">
                        <span className="text-[#5A5A6E] text-[10px] font-bold uppercase mb-1">{t.genreStat}</span>
                        <span className="text-white text-[14px] font-bold">{book.genre}</span>
                    </div>
                </div>

                {/* Primary Button */}
                <button
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('medium'); setShowReservation(true); }}
                    className="w-full py-4.5 rounded-2xl bg-[#2AABEE] text-white font-bold text-lg shadow-lg shadow-[#2AABEE]/20 mb-10 active:scale-98 transition-all"
                >
                    {t.reserveBook}
                </button>

                {/* Reviews */}
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-white text-[17px] font-bold">{t.reviews}</h2>
                        <button
                            onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setShowReviewForm(!showReviewForm); }}
                            className="text-[#2AABEE] text-xs font-bold"
                        >
                            {t.addReview}
                        </button>
                    </div>

                    {showReviewForm && (
                        <div className="mb-6 p-5 rounded-3xl bg-[#1A1A27] border border-white/10 animate-in zoom-in-95">
                            <div className="flex gap-2 mb-4 justify-center">
                                {[1, 2, 3, 4, 5].map(s => (
                                    <Star key={s} size={24} onClick={() => setUserRating(s)} className={userRating >= s ? "fill-[#2AABEE] text-[#2AABEE]" : "text-[#3D3D4D]"} />
                                ))}
                            </div>
                            <textarea
                                value={reviewText}
                                onChange={e => setReviewText(e.target.value)}
                                placeholder={t.reviewPlaceholder}
                                className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-sm outline-none h-24 mb-4 resize-none"
                            />
                            <button
                                onClick={() => {
                                    if (!userRating) return;
                                    setReviews([{ id: Date.now(), user: "Сіз", rating: userRating, text: reviewText, date: "Жаңа ғана" }, ...reviews]);
                                    setReviewText(""); setUserRating(0); setShowReviewForm(false);
                                    tg?.HapticFeedback?.notificationOccurred('success');
                                }}
                                className="w-full py-3 bg-white text-black font-bold rounded-xl"
                            >
                                ЖІБЕРУ
                            </button>
                        </div>
                    )}

                    <div className="space-y-3">
                        {reviews.length === 0 ? (
                            <p className="text-[#5A5A6E] text-center py-6 text-sm opacity-50">{t.noReviews}</p>
                        ) : (
                            reviews.map(r => (
                                <div key={r.id} className="p-4 rounded-3xl bg-[#1A1A27] border border-white/5">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-white font-bold text-sm">{r.user}</span>
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={10} className={i < r.rating ? "fill-[#2AABEE] text-[#2AABEE]" : "text-[#3D3D4D]"} />)}
                                        </div>
                                    </div>
                                    <p className="text-[#8B8B9A] text-sm leading-relaxed">{r.text}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Branches */}
                <div>
                    <h2 className="text-white text-[17px] font-bold mb-5">{t.findInLibraries}</h2>
                    <div className="space-y-3">
                        {branches.map((b, i) => (
                            <div key={i} onClick={() => setSelectedLibrary(b)} className="p-4 rounded-2xl bg-[#1A1A27] border border-white/5 flex items-center justify-between active:scale-98 transition-all">
                                <div>
                                    <p className="text-white font-bold text-[15px]">{b.name}</p>
                                    <p className="text-[#5A5A6E] text-[12px] mt-0.5">{b.address}</p>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${b.available ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                                    {b.available ? "Бар" : "Жоқ"}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modals */}
            {showReservation && (
                <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-end justify-center animate-in fade-in" onClick={() => setShowReservation(false)}>
                    <div className="w-full max-w-[400px] bg-[#1A1A27] rounded-t-[40px] p-8 pb-10 border-t border-white/10" onClick={e => e.stopPropagation()}>
                        <div className="w-10 h-1 bg-white/10 rounded-full mx-auto mb-6" />
                        <h3 className="text-white text-xl font-bold mb-6">{t.reserveBook}</h3>
                        <div className="space-y-4">
                            <input className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-sm" placeholder="Билет нөмірі" />
                            <input type="date" className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-sm" />
                            <button onClick={() => { setShowReservation(false); setToast("Брондау жіберілді!"); setTimeout(() => setToast(""), 3000); }} className="w-full py-4 bg-[#2AABEE] text-white font-bold rounded-2xl shadow-lg">РАСТАУ</button>
                        </div>
                    </div>
                </div>
            )}

            {toast && (
                <div className="fixed top-20 inset-x-5 z-[200] bg-white text-black py-3 px-6 rounded-2xl font-bold text-center shadow-xl animate-bounce">
                    {toast}
                </div>
            )}
        </div>
    );
}
