'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Loader2 } from 'lucide-react';
import { getGeminiResponse } from '@/lib/gemini';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface AIChatBotProps {
    apiKey: string;
    chapterTitle: string;
}

export function AIChatBot({ apiKey, chapterTitle }: AIChatBotProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
        { role: 'model', content: `안녕하세요! 15년 경력의 Rancher 전문가입니다. 지금은 **${chapterTitle}**에 대해 학습 중이시네요. 궁금한 점이 있다면 무엇이든 물어보세요!` }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setIsLoading(true);

        try {
            const history = messages.map(msg => ({
                role: msg.role === 'model' ? 'model' : 'user',
                parts: [{ text: msg.content }]
            }));

            const stream = await getGeminiResponse(apiKey, userMsg, chapterTitle, history);

            let fullResponse = '';
            setMessages(prev => [...prev, { role: 'model', content: '' }]);

            for await (const chunk of stream) {
                const chunkText = chunk.text();
                fullResponse += chunkText;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].content = fullResponse;
                    return newMessages;
                });
            }
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', content: '죄송합니다. API 호출 중 오류가 발생했습니다. API Key를 확인해 주세요.' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={cn(
                    "fixed bottom-6 right-6 w-16 h-16 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 z-40 group",
                    isOpen && "scale-0 opacity-0"
                )}
            >
                <MessageSquare size={28} />
                <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    전문가에게 질문하기
                </span>
            </button>

            {/* Chat Window */}
            <div className={cn(
                "fixed bottom-6 right-6 w-96 max-w-[90vw] h-[600px] max-h-[85vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 z-50 transform origin-bottom-right border border-slate-200 dark:border-slate-800",
                !isOpen && "scale-0 opacity-0 pointer-events-none"
            )}>
                {/* Header */}
                <div className="p-4 bg-gradient-to-r from-primary to-secondary text-white flex justify-between items-center bg-transparent">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                            <Bot size={22} />
                        </div>
                        <div>
                            <div>
                                <p className="font-bold text-sm">학습 어시스턴트</p>
                                <p className="text-[10px] opacity-80 uppercase tracking-tighter">Gemini Flash 기반</p>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Messages */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
                    {messages.map((msg, i) => (
                        <div key={i} className={cn(
                            "flex w-full gap-3 animate-in fade-in duration-300",
                            msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                        )}>
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                                msg.role === 'user' ? "bg-slate-200 dark:bg-slate-800" : "bg-primary/20 text-primary"
                            )}>
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>
                            <div className={cn(
                                "max-w-[75%] p-3 rounded-2xl text-sm leading-relaxed",
                                msg.role === 'user'
                                    ? "bg-primary text-white rounded-tr-none"
                                    : "bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm rounded-tl-none text-slate-700 dark:text-slate-300"
                            )}>
                                {msg.content || <Loader2 size={16} className="animate-spin" />}
                            </div>
                        </div>
                    ))}
                    {isLoading && !messages[messages.length - 1].content && (
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                                <Loader2 size={16} className="animate-spin text-primary" />
                            </div>
                        </div>
                    )}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                    <div className="flex gap-2 p-1 pl-3 bg-slate-100 dark:bg-slate-800 rounded-xl items-center border border-slate-200 dark:border-slate-700">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="궁금한 내용을 입력하세요..."
                            className="flex-1 bg-transparent border-none outline-none text-sm py-2 text-slate-800 dark:text-slate-200 placeholder:text-slate-500"
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            className="p-2 bg-primary text-white rounded-lg disabled:opacity-50 transition-all hover:bg-primary-dark shadow-sm active:scale-95"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
