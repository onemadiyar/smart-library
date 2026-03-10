import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

interface Message {
    id: number;
    role: "user" | "bot";
    text: string;
    time: string;
}

interface ChatContextType {
    messages: Message[];
    isTyping: boolean;
    sendMessage: (text: string, user: any, t: any, tg: any) => Promise<void>;
    clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const N8N_AI_CHAT_URL = 'https://creepier-unreleasing-darrel.ngrok-free.dev/webhook/ai-librarian';

const getTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const isFetching = useRef(false);

    useEffect(() => {
        const saved = localStorage.getItem("ai_chat_history");
        if (saved) {
            try {
                setMessages(JSON.parse(saved));
            } catch (e) {
                setMessages([]);
            }
        }
    }, []);

    useEffect(() => {
        if (messages.length > 0) {
            localStorage.setItem("ai_chat_history", JSON.stringify(messages));
        }
    }, [messages]);

    const sendMessage = async (text: string, user: any, t: any, tg: any) => {
        if (!text.trim() || isFetching.current) return;

        const userMsg: Message = {
            id: Date.now(),
            role: "user",
            text: text.trim(),
            time: getTime(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setIsTyping(true);
        isFetching.current = true;
        tg?.HapticFeedback?.impactOccurred('light');

        try {
            const response = await fetch(N8N_AI_CHAT_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'ngrok-skip-browser-warning': 'true'
                },
                body: JSON.stringify({
                    message: text.trim(),
                    user_id: user?.id || 12345,
                    username: user?.username || 'browser_test',
                    first_name: user?.first_name || 'Guest',
                    platform: 'mini-app'
                })
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const rawText = await response.text();
            let replyText = rawText;
            try {
                const data = JSON.parse(rawText);
                const item = Array.isArray(data) ? data[0] : data;
                replyText = item?.output || item?.text || item?.message || (typeof item === 'string' ? item : replyText);
            } catch (e) { }

            const botMsg: Message = {
                id: Date.now() + 1,
                role: "bot",
                text: replyText || (t.aiErrorMessage || "Кешіріңіз, қате кетті"),
                time: getTime(),
            };

            setMessages((prev) => [...prev, botMsg]);
            tg?.HapticFeedback?.notificationOccurred('success');
        } catch (error) {
            const errorMsg: Message = {
                id: Date.now() + 1,
                role: "bot",
                text: t.aiBusyMessage || "Қазір байланыс үзіліп тұр",
                time: getTime(),
            };
            setMessages((prev) => [...prev, errorMsg]);
            tg?.HapticFeedback?.notificationOccurred('error');
        } finally {
            setIsTyping(false);
            isFetching.current = false;
        }
    };

    const clearHistory = () => {
        setMessages([]);
        localStorage.removeItem("ai_chat_history");
    };

    return (
        <ChatContext.Provider value={{ messages, isTyping, sendMessage, clearHistory }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (context === undefined) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
};
