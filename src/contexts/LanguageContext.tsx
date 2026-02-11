import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { translations, type Language, type TranslationKeys } from '../i18n/translations';

interface LanguageContextType {
    lang: Language;
    toggleLang: () => void;
    t: TranslationKeys;
    isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Language>(() => {
        return (localStorage.getItem('cleardone-lang') as Language) || 'en';
    });

    const toggleLang = useCallback(() => {
        setLang(prev => prev === 'en' ? 'ar' : 'en');
    }, []);

    useEffect(() => {
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
        localStorage.setItem('cleardone-lang', lang);
    }, [lang]);

    const t = translations[lang];
    const isRTL = lang === 'ar';

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
