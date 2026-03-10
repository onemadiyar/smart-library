import React, { useState, useEffect } from "react";
import { Phone, ChevronDown, MapPin, Info, X, Clock } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export function MapScreen() {
  const { t } = useLanguage();

  const districtList = [
    "Алматы ауданы",
    "Байқоңыр ауданы",
    "Есіл ауданы",
    "Сарыарқа ауданы",
    "Нұра ауданы"
  ];

  const [activeTab, setActiveTab] = useState<"main" | "autonomous">("main");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [showDistrictMenu, setShowDistrictMenu] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [branches, setBranches] = useState<any[]>([]);
  const [autonomous, setAutonomous] = useState<any[]>([]);

  // @ts-ignore
  const tg = window.Telegram?.WebApp;

  const GET_LIBRARIES_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-libraries';
  const GET_AUTONOMOUS_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/get-autonomous-points';

  const fetchLibraries = async () => {
    try {
      const queryDistrict = selectedDistrict === "all" ? "All Districts" : selectedDistrict;
      const url = `${GET_LIBRARIES_URL}?district=${encodeURIComponent(queryDistrict)}`;
      const response = await fetch(url, {
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
      const data = await response.json();
      const libs = Array.isArray(data) ? data : (data ? [data] : []);
      setBranches(libs);
    } catch (err) {
      console.error("Failed to fetch libraries:", err);
    }
  };

  const fetchAutonomousPoints = async () => {
    try {
      const response = await fetch(GET_AUTONOMOUS_URL, {
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
      const data = await response.json();
      setAutonomous(Array.isArray(data) ? data : (data ? [data] : []));
    } catch (err) {
      console.error("Failed to fetch autonomous points:", err);
    }
  };

  useEffect(() => {
    fetchLibraries();
    fetchAutonomousPoints();
  }, [selectedDistrict]);

  const filteredBranches = Array.isArray(branches) ? branches.filter(
    (b) => selectedDistrict === "all" || b.district === selectedDistrict
  ) : [];

  const filteredAuto = Array.isArray(autonomous) ? autonomous.filter(
    (p) => selectedDistrict === "all" || p.district === selectedDistrict
  ) : [];

  return (
    <div className="flex flex-col min-h-screen bg-[#111118] font-sans">
      {/* Tab Toggle */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex bg-[#1A1A27] rounded-2xl p-1 shadow-inner">
          <button
            onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setActiveTab("main"); }}
            className={`flex-1 py-3 rounded-xl text-[13px] font-bold transition-all ${activeTab === "main"
              ? "bg-[#00529B] text-white shadow-md"
              : "text-[#8B8B9A]"
              }`}
          >
            {t.mainBranches}
          </button>
          <button
            onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setActiveTab("autonomous"); }}
            className={`flex-1 py-3 rounded-xl text-[13px] font-bold transition-all ${activeTab === "autonomous"
              ? "bg-[#00529B] text-white shadow-md"
              : "text-[#8B8B9A]"
              }`}
          >
            {t.autonomousLibraries}
          </button>
        </div>
      </div>

      {/* District Filter */}
      <div className="px-4 mt-3 relative">
        <button
          onClick={() => setShowDistrictMenu(!showDistrictMenu)}
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#1A1A27] border border-white/8 text-white text-[14px] shadow-lg active:scale-98 transition-all"
        >
          <div className="flex items-center gap-2.5">
            <MapPin size={16} className="text-[#00529B]" />
            <span className="font-semibold">{selectedDistrict === "all" ? t.allDistricts : selectedDistrict}</span>
          </div>
          <ChevronDown size={16} className={`text-[#8B8B9A] transition-transform duration-300 ${showDistrictMenu ? "rotate-180" : ""}`} />
        </button>
        {showDistrictMenu && (
          <div className="absolute left-4 right-4 top-full mt-2 bg-[#1E1E2E] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
            <div className="max-h-64 overflow-y-auto scrollbar-hide">
              {[{ val: "all", label: t.allDistricts }, ...districtList.map(d => ({ val: d, label: d }))].map((item) => (
                <button
                  key={item.val}
                  onClick={() => { setSelectedDistrict(item.val); setShowDistrictMenu(false); }}
                  className={`w-full px-5 py-3.5 text-left text-[13px] font-medium flex items-center justify-between border-b border-white/5 last:border-0 transition-colors ${item.val === selectedDistrict ? "text-[#00529B] bg-[#00529B]/10" : "text-white hover:bg-white/5"
                    }`}
                >
                  {item.label}
                  {item.val === selectedDistrict && <div className="w-1.5 h-1.5 rounded-full bg-[#00529B]" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Self-Service Guide Banner */}
      {activeTab === "autonomous" && (
        <div className="mx-4 mt-4">
          <button
            onClick={() => { tg?.HapticFeedback?.impactOccurred('medium'); setShowGuide(true); }}
            className="w-full p-4.5 rounded-2xl flex items-center gap-4 bg-gradient-to-br from-[#1A1A27] to-[#111118] border border-[#00529B]/20 shadow-xl active:scale-98 transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-[#00529B]/15 flex items-center justify-center flex-shrink-0 shadow-inner">
              <Info size={22} className="text-[#00529B]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white text-[14px] font-bold">{t.howToUseSelfService}</p>
              <p className="text-[#8B8B9A] text-[11px] mt-0.5">{t.instruction}</p>
            </div>
            <ChevronDown size={18} className="text-[#00529B] -rotate-90" />
          </button>
        </div>
      )}

      {/* List Area */}
      <div className="px-4 mt-5 pb-10 space-y-4" onClick={() => setShowDistrictMenu(false)}>
        {activeTab === "main" ? (
          filteredBranches.length === 0 ? (
            <div className="py-20 text-center">
              <MapPin size={48} className="mx-auto text-[#5A5A6E] mb-4 opacity-20" />
              <p className="text-[#5A5A6E] text-[14px] font-semibold">{t.noResults}</p>
            </div>
          ) : (
            filteredBranches.map((branch) => (
              <div
                key={branch.id}
                onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setSelectedPlace(branch); }}
                className="p-4 rounded-2xl bg-[#1A1A27] border border-white/5 active:scale-[0.98] transition-all cursor-pointer shadow-lg group"
              >
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#0A0A0F] shadow-inner border border-white/5">
                    <img
                      src={branch.image || "https://images.unsplash.com/photo-1544640808-32ca72ac7f67"}
                      alt={branch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between mb-1.5">
                        <p className="text-white text-[14px] font-bold leading-tight truncate pr-2">{branch.name}</p>
                        <span className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm ${branch.open ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"}`}>
                          {branch.open ? t.openStatus : t.closedStatus}
                        </span>
                      </div>
                      <p className="text-[#8B8B9A] text-[12px] font-medium line-clamp-1">{branch.address}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock size={12} className="text-[#5A5A6E]" />
                      <p className="text-[#5A5A6E] text-[11px] font-medium">{branch.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )
        ) : (
          filteredAuto.map((point) => (
            <div
              key={point.id}
              onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); setSelectedPlace(point); }}
              className="p-4 rounded-2xl bg-[#1A1A27] border border-white/5 active:scale-[0.98] transition-all cursor-pointer shadow-lg group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-[#0A0A0F] border border-white/5">
                  <img src={point.image} alt={point.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-white text-[14px] font-bold truncate pr-3">{point.name}</p>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#00529B]/15 text-[#00529B] shadow-sm">
                      24/7
                    </span>
                  </div>
                  <p className="text-[#8B8B9A] text-[12px] font-medium truncate">{point.district}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-lg flex items-center justify-center p-6 animate-in fade-in duration-200" onClick={() => setSelectedPlace(null)}>
          <div className="w-full max-w-[340px] bg-[#1A1A27] rounded-[32px] overflow-hidden border border-white/10 shadow-3xl animate-in zoom-in-95 duration-300" onClick={e => e.stopPropagation()}>
            <div className="h-48 w-full relative">
              <img src={selectedPlace.image || "https://images.unsplash.com/photo-1544640808-32ca72ac7f67"} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A27] via-transparent to-transparent" />
              <button onClick={() => setSelectedPlace(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
                <X size={18} />
              </button>
            </div>
            <div className="p-7 relative">
              <h3 className="text-white text-[20px] font-bold leading-tight mb-2">{selectedPlace.name}</h3>
              <p className="text-[#8B8B9A] text-[13px] font-medium mb-6">{selectedPlace.address || selectedPlace.district}</p>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#00529B]">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-white text-[13px] font-semibold">{activeTab === "autonomous" ? "24/7 Ашық" : (selectedPlace.hours || "09:00 - 20:00")}</p>
                    <p className="text-[#5A5A6E] text-[10px] font-bold uppercase tracking-wider">Жұмыс уақыты</p>
                  </div>
                </div>
                {selectedPlace.phone && (
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#10B981]">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-white text-[13px] font-semibold">{selectedPlace.phone}</p>
                      <p className="text-[#5A5A6E] text-[10px] font-bold uppercase tracking-wider">Байланыс</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-8">
                {selectedPlace.phone && (
                  <a href={`tel:${selectedPlace.phone}`} className="flex-1 py-3.5 rounded-2xl bg-[#111118] border border-white/5 text-white flex items-center justify-center active:scale-95 transition-all">
                    <Phone size={18} />
                  </a>
                )}
                <button onClick={() => setSelectedPlace(null)} className="flex-[3] py-3.5 rounded-2xl bg-white text-black font-bold text-[14px] active:scale-95 transition-all shadow-xl">
                  ЖАБУ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[150] flex items-end animate-in fade-in duration-300" onClick={() => setShowGuide(false)}>
          <div className="w-full bg-[#1A1A27] rounded-t-[40px] p-8 border-t border-white/10 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6" />
            <h3 className="text-white text-[18px] font-bold mb-8 text-center">{t.instruction}</h3>
            <div className="space-y-6 mb-10">
              {[
                { step: "1", title: t.scanReaderTicket, desc: t.nfcSupport },
                { step: "2", title: t.stepPlaceBook, desc: "Кітапты арнайы орынға қойыңыз" },
                { step: "3", title: t.stepFollowScreen, desc: "Экрандағы нұсқауларды орындаңыз" },
              ].map((item) => (
                <div key={item.step} className="flex gap-4.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00529B] to-[#A855F7] flex items-center justify-center flex-shrink-0 shadow-lg text-white font-black text-[15px]">
                    {item.step}
                  </div>
                  <div className="py-0.5">
                    <p className="text-white text-[15px] font-bold leading-tight">{item.title}</p>
                    {item.desc && <p className="text-[#8B8B9A] text-[12px] font-medium mt-1 uppercase tracking-tight opacity-80">{item.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setShowGuide(false)} className="w-full py-4 rounded-2xl bg-white text-black font-bold uppercase tracking-widest text-[13px] shadow-xl">
              ТҮСІНІКТІ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
