import { useState, useEffect } from 'react';

export function useSettings() {
    const [apiKey, setApiKey] = useState<string | null>(null);
    const [progress, setProgress] = useState<Record<string, boolean>>({});
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Load API Key from Session Storage (Security)
        const storedKey = sessionStorage.getItem('gemini_api_key');
        if (storedKey) setApiKey(storedKey);

        // Load Progress from Local Storage (Persistence)
        const storedProgress = localStorage.getItem('tutorial_progress');
        if (storedProgress) {
            setProgress(JSON.parse(storedProgress));
        }

        // Theme preference
        const theme = localStorage.getItem('theme');
        if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }, []);

    const saveApiKey = (key: string) => {
        sessionStorage.setItem('gemini_api_key', key);
        setApiKey(key);
    };

    const markChapterComplete = (id: string) => {
        const newProgress = { ...progress, [id]: true };
        localStorage.setItem('tutorial_progress', JSON.stringify(newProgress));
        setProgress(newProgress);
    };

    const toggleTheme = () => {
        const newTheme = isDarkMode ? 'light' : 'dark';
        setIsDarkMode(!isDarkMode);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return {
        apiKey,
        saveApiKey,
        progress,
        markChapterComplete,
        isDarkMode,
        toggleTheme
    };
}
