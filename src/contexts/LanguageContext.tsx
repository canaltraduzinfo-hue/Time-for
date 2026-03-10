import React, { createContext, useContext, useState, useEffect } from 'react';
import en from '../languages/en.json';
import pt from '../languages/pt.json';
import es from '../languages/es.json';
import zh from '../languages/zh.json';
import hi from '../languages/hi.json';
import ar from '../languages/ar.json';
import fr from '../languages/fr.json';
import ru from '../languages/ru.json';
import de from '../languages/de.json';
import ja from '../languages/ja.json';

type Translations = Record<string, string>;

const translations: Record<string, Translations> = {
  en, pt, es, zh, hi, ar, fr, ru, de, ja
};

type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_language');
    if (savedLang && translations[savedLang]) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: string) => {
    if (translations[lang]) {
      setLanguageState(lang);
      localStorage.setItem('app_language', lang);
    }
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
