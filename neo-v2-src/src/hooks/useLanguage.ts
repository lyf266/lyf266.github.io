import { useCallback, useEffect, useState } from 'react';
import type { BilingualText, Language } from '../types/portfolio';

const STORAGE_KEY = 'f1are-lang';

function readInitialLanguage(fallback: Language): Language {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'zh' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage read failures in restricted contexts
  }
  return fallback;
}

export interface UseLanguageResult {
  readonly language: Language;
  readonly setLanguage: (lang: Language) => void;
  readonly toggleLanguage: () => void;
  readonly t: (text: BilingualText) => string;
}

export function useLanguage(defaultLanguage: Language = 'zh'): UseLanguageResult {
  const [language, setLanguageState] = useState<Language>(() =>
    readInitialLanguage(defaultLanguage),
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures
    }
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const t = useCallback(
    (text: BilingualText) => (language === 'zh' ? text.zh : text.en),
    [language],
  );

  return {
    language,
    setLanguage,
    toggleLanguage,
    t,
  };
}
