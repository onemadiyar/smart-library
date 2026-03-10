import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, Bot, X, ChevronRight, Sparkles, Clock } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router";

const genres = ["All", "Фантастика", "Ғылым", "Балалар", "Фэнтези", "Поэзия", "Архитектура"];
const languages = ["All", "Қазақ", "Орыс", "Ағылшын"];

const N8N_SEARCH_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/book-search';
const N8N_NEW_BOOKS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-new-books';

export function SearchScreen() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedLang, setSelectedLang] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [books, setBooks] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [trendingBooks, setTrendingBooks] = useState<any[]>([]);
  const [popularBooks, setPopularBooks] = useState<any[]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [newArrivals, setNewArrivals] = useState<any[]>([]);
  const [isLoadingArrivals, setIsLoadingArrivals] = useState(false);

  // @ts-ignore
  const tg = window.Telegram?.WebApp;

  const fetchRecommendations = async () => {
    try {
      const response = await fetch(N8N_SEARCH_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          query: "",
          ui_language: language
        })
      });

      if (!response.ok) throw new Error('Failed to fetch recommendations');
      const data = await response.json();

      let results = [];
      if (Array.isArray(data)) results = data;
      else if (data.books) results = data.books;
      else if (data.data) results = data.data;

      setTrendingBooks(results.slice(0, 4));
      setPopularBooks(results.slice(4, 10));
    } catch (error) {
      console.error('❌ Error fetching recommendations:', error);
    }
  };

  const fetchNewArrivals = async () => {
    setIsLoadingArrivals(true);
    try {
      const response = await fetch(N8N_NEW_BOOKS_URL, {
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
      const data = await response.json();
      setNewArrivals(Array.isArray(data) ? data.slice(0, 10) : []);
    } catch (err) {
      console.error("Failed to fetch new arrivals:", err);
    } finally {
      setIsLoadingArrivals(false);
    }
  };

  const loadHistory = () => {
    const saved = localStorage.getItem("search_history");
    if (saved) {
      try {
        setSearchHistory(JSON.parse(saved));
      } catch (e) {
        setSearchHistory([]);
      }
    }
  };

  const addToHistory = (q: string) => {
    if (!q.trim()) return;
    const clean = q.trim();
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item !== clean);
      const updated = [clean, ...filtered].slice(0, 10);
      localStorage.setItem("search_history", JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem("search_history");
  };

  const performSearch = async (searchTerm: string, genre: string, lang: string) => {
    if (!searchTerm && genre === "All" && lang === "All") {
      setBooks([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(N8N_SEARCH_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          query: searchTerm,
          genre: genre === "All" ? null : genre,
          language: lang === "All" ? null : lang,
          ui_language: language
        })
      });

      if (!response.ok) throw new Error('Search failed');
      const data = await response.json();

      let results = [];
      if (Array.isArray(data)) results = data;
      else if (data.books) results = data.books;

      setBooks(results);
    } catch (error) {
      console.error('❌ Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
    fetchNewArrivals();
    loadHistory();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.trim()) {
        performSearch(query, selectedGenre, selectedLang);
        addToHistory(query);
      } else {
        setBooks([]);
      }
    }, 800);

    return () => clearTimeout(delayDebounceFn);
  }, [query, selectedGenre, selectedLang]);

  return (
    <div className="flex flex-col min-h-screen bg-[#111118] font-sans">
      {/* Search Header */}
      <div className="px-5 pt-8 pb-4">
        <h1 className="text-white text-3xl font-bold tracking-tight mb-6">
          {t.search}
        </h1>

        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A6E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white text-[14px] font-medium placeholder-[#5A5A6E] outline-none focus:border-[#00529B]/40 transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5A5A6E]"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button
            onClick={() => {
              tg?.HapticFeedback?.impactOccurred('light');
              setShowFilters(!showFilters);
            }}
            className={`w-12 h-12 flex items-center justify-center rounded-2xl transition-all ${showFilters
              ? "bg-[#00529B] text-white shadow-lg shadow-[#00529B]/10"
              : "bg-white/5 border border-white/10 text-[#5A5A6E]"
              }`}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-4 p-5 rounded-3xl bg-[#1A1A27] border border-white/5 shadow-2xl animate-in fade-in duration-300">
            <div className="mb-4">
              <p className="text-[#8B8B9A] text-[11px] font-bold uppercase mb-2 ml-1">{t.filterGenre}</p>
              <div className="flex flex-wrap gap-2">
                {genres.map(g => (
                  <button
                    key={g}
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setSelectedGenre(g); }}
                    className={`px-4 py-1.5 rounded-xl text-[12px] font-medium transition-all ${selectedGenre === g
                      ? "bg-[#00529B] text-white"
                      : "bg-white/5 text-[#8B8B9A] hover:text-white"
                      }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[#8B8B9A] text-[11px] font-bold uppercase mb-2 ml-1">{t.filterLanguage}</p>
              <div className="flex flex-wrap gap-2">
                {languages.map(l => (
                  <button
                    key={l}
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setSelectedLang(l); }}
                    className={`px-4 py-1.5 rounded-xl text-[12px] font-medium transition-all ${selectedLang === l
                      ? "bg-[#00529B] text-white"
                      : "bg-white/5 text-[#8B8B9A] hover:text-white"
                      }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 pb-24 scrollbar-hide">
        {isLoading ? (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map(i => <div key={i} className="h-28 bg-white/5 rounded-3xl animate-pulse" />)}
          </div>
        ) : query.length > 0 || selectedGenre !== "All" || selectedLang !== "All" ? (
          <div className="space-y-3 py-4">
            {books.length > 0 && <p className="text-[#8B8B9A] text-[11px] font-medium mb-1">{books.length} {t.booksFound}</p>}
            {books.map((book: any, idx) => (
              <div
                key={book.id || idx}
                onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); navigate(`/book/${book.id}`, { state: { book } }); }}
                className="flex gap-4 p-3 rounded-3xl bg-[#1A1A27] border border-white/5 active:scale-98 transition-all group"
              >
                <div className="w-16 h-22 rounded-xl overflow-hidden flex-shrink-0 bg-[#0A0A0F]">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <h3 className="text-white text-[15px] font-bold truncate pr-3">{book.title}</h3>
                    <p className="text-[#8B8B9A] text-[12px] font-medium mt-0.5">{book.author}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-white/5 text-[#5A5A6E] text-[10px] font-bold">{book.genre}</span>
                    <span className="px-2 py-0.5 rounded-lg bg-white/5 text-[#5A5A6E] text-[10px] font-bold">{book.language}</span>
                  </div>
                </div>
              </div>
            ))}
            {books.length === 0 && (
              <div className="py-20 text-center opacity-30">
                <Search size={48} className="mx-auto text-white mb-4" />
                <p className="text-white text-[14px] font-medium">{t.noResults}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="py-6 space-y-12">
            {/* Search History */}
            {searchHistory.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white text-lg font-bold">Іздеу тарихы</h2>
                  <button onClick={clearHistory} className="text-[#F43F5E] text-[11px] font-bold uppercase tracking-wider">Тазалау</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => { setQuery(item); tg?.HapticFeedback?.impactOccurred('light'); }}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/8 text-white/60 text-[12px] font-medium hover:text-white hover:border-white/20 transition-all flex items-center gap-2"
                    >
                      <Clock size={12} className="text-[#5A5A6E]" />
                      {item}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* New Arrivals */}
            {newArrivals.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-white text-lg font-bold">{t.newArrivals}</h2>
                  <ChevronRight size={18} className="text-[#5A5A6E]" />
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5 scrollbar-hide snap-x">
                  {newArrivals.map((book, idx) => (
                    <div
                      key={book.id || idx}
                      onClick={() => navigate(`/book/${book.id}`, { state: { book } })}
                      className="flex-shrink-0 w-[140px] snap-start"
                    >
                      <div className="aspect-[2/3] rounded-2xl overflow-hidden mb-3 shadow-lg border border-white/5">
                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                      </div>
                      <h3 className="text-white text-[13px] font-bold truncate pr-1">{book.title}</h3>
                      <p className="text-[#8B8B9A] text-[11px] font-medium truncate mt-0.5">{book.author}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* AI Call Checkpoint */}
            <button
              onClick={() => { tg?.HapticFeedback?.impactOccurred('medium'); navigate('/ai-chat'); }}
              className="w-full p-6 rounded-[32px] bg-gradient-to-br from-[#1E1A27] to-[#111118] border border-white/5 flex items-center gap-4 relative overflow-hidden active:scale-98 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#00529B]/10 flex items-center justify-center border border-[#00529B]/10">
                <Sparkles size={24} className="text-[#00529B]" />
              </div>
              <div className="text-left">
                <p className="text-white text-[16px] font-bold">{t.askAI}</p>
                <p className="text-[#8B8B9A] text-[12px] font-medium mt-0.5">Кітап іздеудегі ақылды серіктес</p>
              </div>
              <ChevronRight size={20} className="ml-auto text-[#5A5A6E]" />
            </button>

            {/* Popular/Trending recommendations */}
            {trendingBooks.length > 0 && (
              <section>
                <h2 className="text-white text-lg font-bold mb-5">{t.trending}</h2>
                <div className="space-y-3">
                  {popularBooks.map((book, idx) => (
                    <div
                      key={book.id || idx}
                      onClick={() => navigate(`/book/${book.id}`, { state: { book } })}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-[#1A1A27] border border-white/5 active:scale-98 transition-all"
                    >
                      <img src={book.cover} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-[14px] font-bold truncate">{book.title}</p>
                        <p className="text-[#8B8B9A] text-[11px] font-medium mt-0.5">{book.author}</p>
                      </div>
                      <ChevronRight size={16} className="text-[#3D3D4D]" />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
