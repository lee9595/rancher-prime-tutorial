'use client';

import React, { useState } from 'react';
import { Chapter } from '@/data/tutorial-content';
import { CheckCircle2, ChevronRight, Award } from 'lucide-react';

interface QuizCardProps {
    chapter: Chapter;
    onComplete: () => void;
}

export function QuizCard({ chapter, onComplete }: QuizCardProps) {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);

    const handleLevelComplete = () => {
        onComplete();
    };

    const isCorrect = selectedOption === chapter.quiz.answerIndex;

    return (
        <div className="mt-12 p-8 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5">
                <Award size={120} />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Award size={20} />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-wider text-slate-500">챕터 퀴즈</span>
                </div>

                <h3 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100">
                    {chapter.quiz.question}
                </h3>

                <div className="grid gap-3">
                    {chapter.quiz.options.map((option, index) => (
                        <button
                            key={index}
                            disabled={showResult}
                            onClick={() => setSelectedOption(index)}
                            className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 font-medium ${selectedOption === index
                                ? 'border-primary bg-primary/5 text-primary'
                                : 'border-slate-50 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30'
                                }`}
                        >
                            <div className="flex justify-between items-center">
                                <span>{option}</span>
                                {selectedOption === index && !showResult && <ChevronRight size={18} />}
                            </div>
                        </button>
                    ))}
                </div>

                {!showResult ? (
                    <button
                        disabled={selectedOption === null}
                        onClick={() => setShowResult(true)}
                        className="mt-8 px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                    >
                        정답 확인하기
                    </button>
                ) : (
                    <div className={`mt-8 p-6 rounded-xl border ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                        } animate-in fade-in slide-in-from-top-4 duration-500`}>
                        <div className="flex items-start gap-4">
                            <div className={`p-2 rounded-full ${isCorrect ? 'bg-green-100 dark:bg-green-800 text-green-600 dark:text-green-300' : 'bg-red-100 dark:bg-red-800 text-red-600 dark:text-red-300'}`}>
                                <CheckCircle2 size={24} />
                            </div>
                            <div className="flex-1">
                                <h4 className={`text-lg font-bold mb-2 ${isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                                    {isCorrect ? '정답입니다!' : '아쉽네요, 다시 한번 확인해 보세요.'}
                                </h4>
                                <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                                    {chapter.quiz.explanation}
                                </p>
                                {isCorrect && (
                                    <button
                                        onClick={handleLevelComplete}
                                        className="px-6 py-2 bg-secondary hover:bg-secondary-dark text-white rounded-lg font-bold transition-all"
                                    >
                                        다음 챕터로 이동
                                    </button>
                                )}
                                {!isCorrect && (
                                    <button
                                        onClick={() => { setShowResult(false); setSelectedOption(null); }}
                                        className="px-6 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 rounded-lg font-bold transition-all"
                                    >
                                        다시 시도
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
