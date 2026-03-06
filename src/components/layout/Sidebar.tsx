'use client';

import React from 'react';
import { tutorialChapters } from '@/data/tutorial-content';
import { CheckCircle2, Circle, GraduationCap } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface SidebarProps {
    currentChapterId: string;
    onChapterSelect: (id: string) => void;
    progress: Record<string, boolean>;
}

export function Sidebar({ currentChapterId, onChapterSelect, progress }: SidebarProps) {
    return (
        <aside className="w-80 h-full bg-[var(--sidebar-bg)] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-xl z-10 transition-colors duration-300">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-br from-[#00A3AD] to-[#30BA78] text-white">
                <div className="flex items-center gap-3 mb-2">
                    <GraduationCap size={28} />
                    <h1 className="text-xl font-bold tracking-tight">Rancher 허브</h1>
                </div>
                <p className="text-xs opacity-90 font-medium text-white px-8 pb-4">전문가 가이드 튜토리얼</p>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {tutorialChapters.map((chapter) => {
                    const isActive = currentChapterId === chapter.id;
                    const isDone = progress[chapter.id];

                    return (
                        <button
                            key={chapter.id}
                            onClick={() => onChapterSelect(chapter.id)}
                            className={cn(
                                "w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group text-left",
                                isActive
                                    ? "bg-slate-100 dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700"
                                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "flex-shrink-0 transition-colors duration-300",
                                    isDone ? "text-secondary" : "text-slate-400"
                                )}>
                                    {isDone ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                </div>
                                <span className={cn(
                                    "text-sm font-semibold transition-colors",
                                    isActive ? "text-primary dark:text-primary" : "text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200"
                                )}>
                                    {chapter.title}
                                </span>
                            </div>
                            {isActive && (
                                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex items-center justify-center text-slate-500 font-bold">
                        EX
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">15년 경력 전문가</p>
                        <p className="text-[10px] text-slate-500">Rancher Prime 가이드</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
