import React, { createContext, useContext, useEffect, useState } from 'react';
import { siteMeta } from '../data/profile';

const STORAGE_KEY = 'portfolio-lang';
const LanguageContext = createContext(null);

export function pickText(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return value;
  if (typeof value === 'object' && ('zh' in value || 'en' in value)) {
    return value[lang] ?? value.zh ?? value.en ?? '';
  }
  return String(value);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = pickText(siteMeta.title, lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  };

  const t = (value) => pickText(value, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
