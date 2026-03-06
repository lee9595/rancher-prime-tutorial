'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { QuizCard } from '@/components/tutorial/QuizCard';
import { AIChatBot } from '@/components/ai/AIChatBot';
import { ApiKeyModal } from '@/components/setup/ApiKeyModal';
import { useSettings } from '@/hooks/useSettings';
import { tutorialChapters } from '@/data/tutorial-content';
import { Sun, Moon, LogOut, Terminal, BookOpen, Settings } from 'lucide-react';

export default function Home() {
    const { apiKey, saveApiKey, progress, markChapterComplete, isDarkMode, toggleTheme } = useSettings();
    const [currentChapterId, setCurrentChapterId] = useState(tutorialChapters[0].id);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const currentChapter = tutorialChapters.find(c => c.id === currentChapterId) || tutorialChapters[0];

    const handleNextChapter = () => {
        const currentIndex = tutorialChapters.findIndex(c => c.id === currentChapterId);
        if (currentIndex < tutorialChapters.length - 1) {
            setCurrentChapterId(tutorialChapters[currentIndex + 1].id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="flex h-screen w-full bg-[var(--background)] transition-colors duration-300">
            {!apiKey && <ApiKeyModal onSave={saveApiKey} />}

            <Sidebar
                currentChapterId={currentChapterId}
                onChapterSelect={setCurrentChapterId}
                progress={progress}
            />

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Header */}
                <header className="h-16 flex items-center justify-between px-8 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md z-20">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                        <BookOpen size={16} />
                        <span>튜토리얼</span>
                        <span className="mx-2 opacity-30">/</span>
                        <span className="text-slate-800 dark:text-slate-200 font-bold">{currentChapter.title}</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                        >
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800" />
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-[10px] font-bold uppercase tracking-wider">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            API 연결됨
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/30 dark:bg-slate-950/20">
                    <div className="max-w-4xl mx-auto py-16 px-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Markdown Content (Rendered with Tailwind Typography) */}
                        <article className="prose prose-slate dark:prose-invert prose-headings:font-bold prose-h1:text-4xl prose-h1:mb-8 prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800 prose-pre:shadow-2xl prose-code:text-primary max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: convertMarkdownToHtml(currentChapter.content) }} />
                        </article>

                        {/* Quiz Section */}
                        <QuizCard
                            chapter={currentChapter}
                            onComplete={() => {
                                markChapterComplete(currentChapter.id);
                                handleNextChapter();
                            }}
                        />

                        <footer className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-slate-400 text-xs">
                            <p>© 2024 Rancher Prime 인터랙티브 허브. Gemini AI 기반.</p>
                            <div className="flex gap-4">
                                <span>개인정보처리방침</span>
                                <span>보안</span>
                                <span>사이트맵</span>
                            </div>
                        </footer>
                    </div>
                </div>

                {/* AI Assistant */}
                {apiKey && (
                    <AIChatBot apiKey={apiKey} chapterTitle={currentChapter.title} />
                )}
            </main>
        </div>
    );
}

// Simple markdown to HTML converter (since we can't install marked/remark easily in this demo flow without npm)
function convertMarkdownToHtml(md: string) {
    return md
        .replace(/^# (.*$)/gm, '<h1>$1</h1>')
        .replace(/^## (.*$)/gm, '<h2>$1</h2>')
        .replace(/^### (.*$)/gm, '<h3>$1</h3>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.*?)`/g, '<code class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-primary">$1</code>')
        .replace(/- (.*$)/gm, '<li>$1</li>')
        .replace(/<li>(.*?)<\/li>/gs, '<ul><li>$1</li></ul>') // Simplified
        .split('\n\n').map(p => p.startsWith('<h') || p.startsWith('<ul') ? p : `<p>${p}</p>`).join('');
}
