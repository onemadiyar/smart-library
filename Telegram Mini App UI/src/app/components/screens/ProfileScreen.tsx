import React, { useState, useEffect } from "react";
import { ChevronRight, BookOpen, Clock, Star, AlertCircle, X, QrCode, Medal, Trophy, CheckCircle2, Bookmark, Sparkles, ChevronLeft } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router";

const N8N_PROFILE_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/user-profile';
const N8N_REPORT_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/bug-report';

export function ProfileScreen() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [loans, setLoans] = useState<any[]>([
    { id: '1', title: "Кемел адам", author: "Қайрат Жолдыбайұлы", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200", days_left: "10" },
    { id: '2', title: "Абай жолы", author: "Мұхтар Әуезов", cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200", days_left: "3" },
    { id: '3', title: "Ұлпан", author: "Ғабит Мүсірепов", cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=200", days_left: "-2" }
  ]);
  const [readingHistory] = useState<any[]>([
    { id: 'h1', title: "Қан мен тер", author: "Әбдіжәміл Нүрпейісов", cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200" },
    { id: 'h2', title: "Көшпенділер", author: "Ілияс Есенберлин", cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=200" },
    { id: 'h3', title: "Ақбілек", author: "Жүсіпбек Аймауытов", cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200" }
  ]);
  const [myList] = useState<any[]>([
    { id: 'm1', title: "Қара сөздер", author: "Абай Құнанбаев", cover: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=200" },
    { id: 'm2', title: "Ботагөз", author: "Сәбит Мұқанов", cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200" }
  ]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"loans" | "history" | "list">("loans");

  // Modal & Popup States
  const [showModal, setShowModal] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketNumber] = useState(() => Math.floor(100000000000 + Math.random() * 900000000000).toString());
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [extensionStatus, setExtensionStatus] = useState<{ id: string | null, msg: string }>({ id: null, msg: "" });

  // Telegram User Detection
  // @ts-ignore
  const tg = window.Telegram?.WebApp;
  const user = tg?.initDataUnsafe?.user;

  // Fetch Loans from DB via n8n
  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const response = await fetch(N8N_PROFILE_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': 'true'
          },
          body: JSON.stringify({ user_id: user?.id || 'guest_id' })
        });
        const data = await response.json();
        setLoans(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Failed to fetch loans:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchLoans();
  }, [user?.id]);

  const handleSendReport = async () => {
    if (!email || !message) return;
    setIsSending(true);
    tg?.HapticFeedback?.impactOccurred('light');

    try {
      await fetch(N8N_REPORT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          email,
          message,
          user_id: user?.id || 'browser_test',
          username: user?.username || 'unknown',
          type: 'bug_report'
        })
      });
      setSent(true);
      tg?.HapticFeedback?.notificationOccurred('success');
      setTimeout(() => {
        setShowModal(false);
        setSent(false);
        setEmail("");
        setMessage("");
      }, 2500);
    } catch (e) {
      console.error(e);
      tg?.HapticFeedback?.notificationOccurred('error');
    } finally {
      setIsSending(false);
    }
  };

  const handleExtend = async (loanId: string) => {
    setExtensionStatus({ id: loanId, msg: "..." });
    tg?.HapticFeedback?.impactOccurred('medium');

    try {
      const response = await fetch(N8N_REPORT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({ type: 'extend_loan', loan_id: loanId, user_id: user?.id })
      });

      if (response.ok) {
        setExtensionStatus({ id: loanId, msg: t.extensionSent });
        tg?.HapticFeedback?.notificationOccurred('success');
      } else {
        throw new Error();
      }
    } catch (e) {
      setExtensionStatus({ id: loanId, msg: t.extensionError });
      tg?.HapticFeedback?.notificationOccurred('error');
    }

    setTimeout(() => setExtensionStatus({ id: null, msg: "" }), 3000);
  };

  const getBarColor = (daysLeft: number) => {
    if (daysLeft <= 2) return "#F43F5E";
    if (daysLeft <= 5) return "#F59E0B";
    return "#00529B";
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#111118] pb-24 font-sans">
      {/* Profile Header */}
      <div className="px-5 pt-8 pb-8 flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-6">
          <button onClick={() => navigate("/")} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <ChevronLeft size={20} className="text-white" />
          </button>
          <h1 className="text-white text-[17px] font-bold">{t.profile}</h1>
          <div className="w-10 h-10" /> {/* Spacer */}
        </div>

        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#00529B] to-[#A855F7] p-0.5 shadow-xl shadow-[#00529B]/10">
            <div className="w-full h-full rounded-[22px] bg-[#111118] flex items-center justify-center overflow-hidden">
              {user?.photo_url ? (
                <img src={user.photo_url} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-3xl">👤</span>
              )}
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#1A1A27] border-4 border-[#111118] flex items-center justify-center shadow-lg">
            <Medal size={14} className="text-[#F59E0B]" />
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-white text-xl font-bold">
            {user?.first_name || "Guest Reader"}
          </h2>
          <p className="text-[#8B8B9A] text-[12px] font-medium mt-1">
            {user?.username ? `@${user.username}` : `ID: ${user?.id || "---"}`}
          </p>

          <div className="flex flex-col items-center gap-3 mt-4">
            <button
              onClick={() => { setShowTicket(true); tg?.HapticFeedback?.impactOccurred('medium'); }}
              className="px-6 py-2.5 rounded-2xl bg-[#00529B] text-white text-[13px] font-bold shadow-lg shadow-[#00529B]/20 active:scale-95 transition-all flex items-center gap-2"
            >
              <QrCode size={16} />
              Оқырман билетін көрсету
            </button>

            <div className="flex items-center justify-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/8 flex items-center gap-2">
                <CheckCircle2 size={13} className="text-[#10B981]" />
                <span className="text-white text-[12px] font-semibold">5 кітап оқылды</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/8 flex items-center gap-2">
                <Trophy size={13} className="text-[#A855F7]" />
                <span className="text-white text-[12px] font-semibold">Level 2</span>
              </div>
            </div>

            {/* Achievements */}
            <div className="flex gap-2 mt-2">
              <div className="px-3 py-1.5 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center gap-2">
                <Star size={10} className="text-[#F59E0B]" />
                <span className="text-[#F59E0B] text-[10px] font-bold uppercase tracking-wider">Алғашқы кітап</span>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-[#A855F7]/10 border border-[#A855F7]/20 flex items-center gap-2">
                <Trophy size={10} className="text-[#A855F7]" />
                <span className="text-[#A855F7] text-[10px] font-bold uppercase tracking-wider">Белсенді оқырман</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-5 flex gap-2 overflow-x-auto scrollbar-hide">
        {(["loans", "history", "list"] as const).map(tab => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); tg?.HapticFeedback?.impactOccurred('light'); }}
            className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-[12px] font-semibold transition-all border ${activeTab === tab
              ? "bg-[#00529B] text-white border-[#00529B] shadow-lg shadow-[#00529B]/10"
              : "bg-white/5 border-white/5 text-[#8B8B9A]"}`}
          >
            {tab === "loans" ? t.activeLoans : tab === "history" ? t.readingHistory : t.addToMyList}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="px-5 space-y-3 flex-1">
        {loading ? (
          [1, 2].map(i => <div key={i} className="h-32 bg-white/5 rounded-2xl animate-pulse" />)
        ) : activeTab === "loans" ? (
          loans.length === 0 ? (
            <div className="py-16 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
              <BookOpen size={32} className="mx-auto text-[#5A5A6E] mb-3 opacity-20" />
              <p className="text-[#8B8B9A] text-[13px] font-medium">{t.noResults}</p>
            </div>
          ) : (
            loans.map((loan) => {
              const daysLeft = loan.days_left !== undefined ? parseInt(loan.days_left) : 0;
              const barColor = getBarColor(daysLeft);
              return (
                <div key={loan.id} className="p-4 rounded-3xl bg-[#1A1A27] border border-white/5 shadow-lg group">
                  <div className="flex gap-4">
                    <div className="w-16 h-22 rounded-xl overflow-hidden flex-shrink-0 bg-[#0A0A0F]">
                      <img src={loan.cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200'} alt={loan.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <h3 className="text-white text-[15px] font-bold truncate">{loan.title}</h3>
                        <p className="text-[#8B8B9A] text-[12px] font-medium mt-0.5">{loan.author}</p>
                      </div>
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1.5 px-0.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: barColor }}>
                            {daysLeft < 0 ? `${Math.abs(daysLeft)} күн кешікті` : `${daysLeft} күн қалды`}
                          </span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${Math.max(10, Math.min(100, (14 - daysLeft) / 14 * 100))}%`, background: barColor }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleExtend(loan.id)}
                    disabled={extensionStatus.id === loan.id}
                    className="w-full mt-4 py-3 rounded-xl bg-white/5 border border-white/8 text-white text-[12px] font-semibold flex items-center justify-center gap-2 active:scale-98 transition-all"
                  >
                    {extensionStatus.id === loan.id ? extensionStatus.msg : (
                      <>
                        <Clock size={14} className="text-[#00529B]" />
                        {t.extend}
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )
        ) : activeTab === "history" ? (
          readingHistory.map(item => (
            <div key={item.id} className="flex gap-4 p-3 rounded-2xl bg-[#1A1A27] border border-white/5 active:scale-98 transition-all">
              <img src={item.cover} className="w-12 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="text-white text-[14px] font-bold truncate">{item.title}</p>
                <p className="text-[#8B8B9A] text-[11px] mt-0.5">{item.author}</p>
              </div>
              <div className="flex items-center">
                <CheckCircle2 size={16} className="text-[#10B981] opacity-40" />
              </div>
            </div>
          ))
        ) : (
          myList.map(item => (
            <div key={item.id} className="flex gap-4 p-3 rounded-2xl bg-[#1A1A27] border border-white/5 active:scale-98 transition-all">
              <img src={item.cover} className="w-12 h-16 rounded-lg object-cover" />
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="text-white text-[14px] font-bold truncate">{item.title}</p>
                <p className="text-[#8B8B9A] text-[11px] mt-0.5">{item.author}</p>
              </div>
              <div className="flex items-center">
                <Bookmark size={16} className="text-[#00529B] opacity-40" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Actions */}
      <div className="px-5 mt-8 space-y-3">
        <button onClick={() => navigate("/admin")} className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-between group active:scale-98 transition-all">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} className="text-[#00529B]" />
            <span className="text-white text-[14px] font-medium">{t.adminPanel}</span>
          </div>
          <ChevronRight size={18} className="text-[#5A5A6E] group-hover:translate-x-1 transition-transform" />
        </button>

        <button onClick={() => setShowModal(true)} className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-between group active:scale-98 transition-all">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} className="text-[#F43F5E]" />
            <span className="text-white text-[14px] font-medium">{t.reportError}</span>
          </div>
          <ChevronRight size={18} className="text-[#5A5A6E] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Ticket Modal */}
      {showTicket && (
        <div className="fixed inset-0 z-[130] bg-black/95 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in" onClick={() => setShowTicket(false)}>
          <div className="w-full max-w-[340px] bg-white rounded-[40px] p-8 flex flex-col items-center animate-in zoom-in-95 duration-300 relative shadow-2xl" onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowTicket(false)} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-black/5 flex items-center justify-center text-black">
              <X size={20} />
            </button>

            <div className="w-full text-center mt-4">
              <h3 className="text-black text-[20px] font-black uppercase tracking-tight mb-1">Менің билетім</h3>
              <p className="text-black/40 text-[12px] font-bold uppercase tracking-widest">{user?.first_name || "READER"}</p>
            </div>

            <div className="w-full bg-[#FAFAFA] border border-black/5 rounded-3xl p-8 mt-8 mb-6 flex flex-col items-center">
              {/* Simulated Barcode */}
              <div className="w-full h-24 flex items-end gap-[1.5px] mb-4">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-black"
                    style={{
                      height: `${60 + Math.random() * 40}%`,
                      opacity: Math.random() > 0.1 ? 1 : 0.4,
                      width: i % 4 === 0 ? '2px' : '1px'
                    }}
                  />
                ))}
              </div>
              <p className="text-black font-mono text-[16px] font-bold tracking-[0.2em]">
                {ticketNumber.match(/.{1,4}/g)?.join(' ')}
              </p>
            </div>

            <div className="w-full py-4 px-6 bg-black/5 rounded-2xl">
              <p className="text-black/50 text-[11px] font-bold text-center leading-tight">Бұл билетті автономды кітапханаларда және станцияларда сканерлеу үшін қолданыңыз</p>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in" onClick={() => setShowQR(false)}>
          <div className="w-full max-w-[320px] bg-white rounded-[40px] p-8 flex flex-col items-center animate-in zoom-in-95 duration-300" onClick={e => e.stopPropagation()}>
            <div className="w-full flex justify-end mb-4">
              <button onClick={() => setShowQR(false)} className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center text-black">
                <X size={20} />
              </button>
            </div>
            <h3 className="text-black text-xl font-bold mb-1">{t.myTicket}</h3>
            <p className="text-black/40 text-[12px] font-medium mb-8">{user?.first_name || "Reader"}</p>
            <div className="w-full aspect-square border-8 border-black rounded-3xl p-4 mb-8">
              <img src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=almlib-user-${user?.id || '12345'}`} alt="QR" className="w-full h-full" />
            </div>
            <div className="bg-black/5 rounded-2xl p-4 text-center">
              <p className="text-black/60 text-[11px] font-medium leading-relaxed">{t.scanQR}</p>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in" onClick={() => setShowModal(false)}>
          <div className="w-full max-w-[380px] bg-[#1A1A27] rounded-[40px] p-7 border border-white/10 animate-in zoom-in-95" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-lg font-bold">{t.bugReportTitle}</h3>
              <button onClick={() => setShowModal(false)} className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-[#8B8B9A]">
                <X size={18} />
              </button>
            </div>
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={48} className="mx-auto text-[#10B981] mb-4" />
                <p className="text-white font-bold">{t.reportSuccess}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] text-[#5A5A6E] font-bold uppercase ml-1 mb-2 block">{t.yourEmail}</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-sm outline-none focus:border-[#00529B]/40 transition-all font-medium" />
                </div>
                <div>
                  <label className="text-[11px] text-[#5A5A6E] font-bold uppercase ml-1 mb-2 block">{t.describeProblem}</label>
                  <textarea rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder="..." className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl p-4 text-white text-sm outline-none focus:border-[#00529B]/40 transition-all resize-none font-medium" />
                </div>
                <button disabled={isSending || !email || !message} onClick={handleSendReport} className="w-full py-4 rounded-2xl bg-[#00529B] text-white font-bold text-[14px] mt-2 active:scale-95 transition-all shadow-lg shadow-[#00529B]/10 disabled:opacity-50">
                  {isSending ? "..." : t.sendReport}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
