import React, { useState } from "react";
import { ChevronLeft, ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { useLanguage } from "../../context/LanguageContext";

export function FAQScreen() {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    // @ts-ignore
    const tg = window.Telegram?.WebApp;

    const toggleOpen = (index: number) => {
        tg?.HapticFeedback?.impactOccurred('light');
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#111118] font-sans">
            {/* Header */}
            <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b border-white/5">
                <button
                    onClick={() => { tg?.HapticFeedback?.impactOccurred('light'); navigate(-1); }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white active:scale-90 transition-all"
                >
                    <ChevronLeft size={20} />
                </button>
                <h1 className="text-white text-[18px] font-bold">{t.faqTitle}</h1>
            </div>

            {/* Content */}
            <div className="flex-1 px-4 py-6 space-y-3 overflow-y-auto scrollbar-hide pb-20">
                {t.faqList.map((item, index) => (
                    <div
                        key={index}
                        className={`rounded-2xl bg-[#1A1A27] border transition-all duration-300 overflow-hidden shadow-lg ${openIndex === index ? "border-[#2AABEE]/30" : "border-white/5"}`}
                    >
                        <button
                            onClick={() => toggleOpen(index)}
                            className="w-full p-4 flex items-center justify-between text-left group"
                        >
                            <div className="flex items-center gap-3">
                                <HelpCircle size={18} className={`transition-colors ${openIndex === index ? "text-[#2AABEE]" : "text-[#5A5A6E]"}`} />
                                <span className="text-white text-[14px] font-semibold leading-tight group-hover:text-[#2AABEE] transition-colors">{item.q}</span>
                            </div>
                            <ChevronDown
                                size={18}
                                className={`text-[#5A5A6E] transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`}
                            />
                        </button>

                        <div
                            className={`px-4 transition-all duration-300 ease-in-out ${openIndex === index ? "pb-4 max-h-[500px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                                }`}
                        >
                            <div className="pt-3 border-t border-white/5">
                                <p className="text-[#8B8B9A] text-[13px] leading-relaxed font-medium">
                                    {item.a}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Contact Card */}
                <div className="pt-4">
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1A1A27] to-[#111118] border border-white/5 text-center shadow-xl">
                        <Sparkles size={24} className="mx-auto text-[#2AABEE] mb-3 opacity-50" />
                        <h3 className="text-white text-[15px] font-bold mb-1">Сұрақтарыңыз қалды ма?</h3>
                        <p className="text-[#8B8B9A] text-[12px] font-medium mb-4">Біздің қолдау көрсету орталығына хабарласыңыз</p>
                        <button className="w-full py-3 rounded-xl bg-white text-black font-bold text-[13px] active:scale-95 transition-all">
                            ХАБАРЛАСУ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
