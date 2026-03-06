'use client';

import React, { useState } from 'react';
import { Key, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { validateApiKey } from '@/lib/gemini';

interface ApiKeyModalProps {
    onSave: (key: string) => void;
}

export function ApiKeyModal({ onSave }: ApiKeyModalProps) {
    const [value, setValue] = useState('');
    const [isValidating, setIsValidating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!value.trim()) return;

        setIsValidating(true);
        setError(null);

        const isValid = await validateApiKey(value);

        if (isValid) {
            onSave(value);
        } else {
            setError('유효하지 않은 API Key입니다. 다시 확인해 주세요.');
            setIsValidating(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-300">
                <div className="p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border-b border-slate-100 dark:border-slate-800 text-center">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4 text-primary">
                        <Key size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Google AI API Key 설정</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        튜토리얼의 AI 기능을 사용하기 위해 <br /> Gemini API Key가 필요합니다.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">API Key</label>
                        <div className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${error ? 'border-red-200 bg-red-50/30' : 'border-slate-100 dark:border-slate-800 focus-within:border-primary bg-slate-50 dark:bg-slate-800/50'
                            }`}>
                            <ShieldCheck size={20} className={error ? 'text-red-400' : 'text-slate-400'} />
                            <input
                                type="password"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                placeholder="AI API Key를 입력하세요"
                                className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
                            />
                        </div>
                        {error && (
                            <p className="text-xs text-red-500 flex items-center gap-1 mt-2 animate-in slide-in-from-left-2">
                                <AlertCircle size={12} /> {error}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isValidating || !value.trim()}
                        className="w-full py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                        {isValidating ? (
                            <>
                                <Loader2 size={20} className="animate-spin" />
                                유효성 검사 중...
                            </>
                        ) : (
                            '시작하기'
                        )}
                    </button>

                    <p className="text-[10px] text-center text-slate-400 leading-relaxed">
                        * 입력하신 API Key는 브라우저의 Session Storage에만 저장되며, <br />
                        서버로 전송되거나 하드코딩되지 않습니다.
                    </p>
                </form>
            </div>
        </div>
    );
}
