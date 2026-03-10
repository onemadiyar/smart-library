import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, User, ChevronLeft } from "lucide-react";

export function AdminLoginScreen() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // @ts-ignore
    const tg = window.Telegram?.WebApp;

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        tg?.HapticFeedback?.impactOccurred('medium');
        // Пароль: almaty2024
        if (username === "admin" && password === "almaty2024") {
            tg?.HapticFeedback?.notificationOccurred('success');
            localStorage.setItem("admin_auth", "true");
            navigate("/admin/dashboard");
        } else {
            tg?.HapticFeedback?.notificationOccurred('error');
            setError("Қате логин немесе пароль");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#0A0A0F] font-sans p-6">
            <div className="relative flex flex-col bg-[#111118] w-full max-w-[440px] p-10 rounded-[40px] shadow-2xl border border-white/5">
                <button
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); navigate("/profile"); }}
                    className="absolute top-8 left-8 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#8B8B9A] hover:text-white transition-colors"
                >
                    <ChevronLeft size={20} />
                </button>

                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-[#2AABEE]/10 rounded-2xl flex items-center justify-center mx-auto mb-5 text-[#2AABEE] shadow-inner">
                        <Lock size={28} />
                    </div>
                    <h1 className="text-white text-2xl font-bold tracking-tight uppercase">Админ Панель</h1>
                    <p className="text-[#8B8B9A] text-sm mt-2 font-medium">Кітапхананы басқару жүйесі</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-[11px] text-[#8B8B9A] font-bold uppercase tracking-wider ml-1">Логин</label>
                        <div className="relative">
                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3D3D4D]" />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:bg-black focus:border-[#2AABEE]/30 transition-all font-medium"
                                placeholder="username"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[11px] text-[#8B8B9A] font-bold uppercase tracking-wider ml-1">Құпия сөз</label>
                        <div className="relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3D3D4D]" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#0A0A0F] border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:bg-black focus:border-[#2AABEE]/30 transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 py-2 rounded-xl animate-in shake duration-300">
                            <p className="text-red-400 text-xs font-bold text-center">{error}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-white text-black font-bold py-4 rounded-2xl shadow-xl active:scale-95 transition-all mt-4 uppercase tracking-widest text-[14px]"
                    >
                        Кіру
                    </button>
                </form>

                <p className="text-center text-[#3D3D4D] text-[10px] uppercase font-bold tracking-[0.2em] mt-10">
                    Қорғалған жүйе v2.0
                </p>
            </div>
        </div>
    );
}
