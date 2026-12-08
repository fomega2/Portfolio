import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const Preferences = createContext(null);
const stored = (key, fallback) => {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};

export const PreferencesProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => stored('portfolio-theme', 'dark') === 'light' ? 'light' : 'dark');
    const [language, setLanguage] = useState(() => stored('portfolio-language', 'en') === 'es' ? 'es' : 'en');
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.lang = language;
        try {
            localStorage.setItem('portfolio-theme', theme);
            localStorage.setItem('portfolio-language', language);
        } catch { /* Preferences still work when browser storage is unavailable. */ }
    }, [theme, language]);
    const t = text => language === 'es' ? translations[text] || text : text;
    return <Preferences.Provider value={{ theme, setTheme, language, setLanguage, t }}>{children}</Preferences.Provider>;
};

export const usePreferences = () => useContext(Preferences);

export const PreferenceControls = () => {
    const { theme, setTheme, language, setLanguage, t } = usePreferences();
    return <div className="preferenceControls">
        <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t('Toggle light mode')} aria-pressed={theme === 'light'}>{theme === 'dark' ? t('Light mode') : t('Dark mode')}</button>
        <label><span className="srOnly">{t('Language')}</span><select value={language} onChange={event => setLanguage(event.target.value)} aria-label={t('Language')}><option value="en">English</option><option value="es">Español</option></select></label>
    </div>;
};
