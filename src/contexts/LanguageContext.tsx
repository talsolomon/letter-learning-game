import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'he';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.back': 'Back',
    'nav.learn': 'Learn',
    'nav.memory': 'Memory Game',
    
    // Main page
    'main.title': 'Fun Learning Games!',
    'main.subtitle': 'Learn and play with flags, letters, and numbers!',
    'main.flags': 'Flags',
    'main.letters': 'Letters',
    'main.numbers': 'Numbers',
    
    // Flags
    'flags.learn.title': 'Learn Flags',
    'flags.memory.title': 'Memory Game',
    'flags.speak': 'Speak',
    'flags.speaking': 'Speaking...',
    'flags.moreInfo': 'More Info',
    'flags.hideInfo': 'Hide Info',
    'flags.previous': 'Previous',
    'flags.next': 'Next',
    'flags.newGame': 'New Game',
    'flags.playAgain': 'Play Again',
    'flags.moves': 'Moves',
    'flags.time': 'Time',
    'flags.cards': 'Cards',
    'flags.congratulations': 'Congratulations!',
    'flags.won': 'You won in {moves} moves and {time}!',
    
    // Letters
    'letters.learn.title': 'Learn Letters',
    'letters.memory.title': 'Memory Game',
    'letters.listen': 'Listen',
    'letters.listening': 'Listening...',
    
    // Common
    'common.loading': 'Loading...',
  },
  he: {
    // Navigation
    'nav.home': 'בית',
    'nav.back': 'חזרה',
    'nav.learn': 'למידה',
    'nav.memory': 'משחק זיכרון',
    
    // Main page
    'main.title': 'משחקי למידה מהנים!',
    'main.subtitle': 'למדו ושחקו עם דגלים, אותיות ומספרים!',
    'main.flags': 'דגלים',
    'main.letters': 'אותיות',
    'main.numbers': 'מספרים',
    
    // Flags
    'flags.learn.title': 'למדו דגלים',
    'flags.memory.title': 'משחק זיכרון',
    'flags.speak': 'דבר',
    'flags.speaking': 'מדבר...',
    'flags.moreInfo': 'מידע נוסף',
    'flags.hideInfo': 'הסתר מידע',
    'flags.previous': 'הקודם',
    'flags.next': 'הבא',
    'flags.newGame': 'משחק חדש',
    'flags.playAgain': 'שחק שוב',
    'flags.moves': 'צעדים',
    'flags.time': 'זמן',
    'flags.cards': 'כרטיסים',
    'flags.congratulations': 'מזל טוב!',
    'flags.won': 'ניצחת ב-{moves} צעדים וב-{time}!',
    
    // Letters
    'letters.learn.title': 'למדו אותיות',
    'letters.memory.title': 'משחק זיכרון',
    'letters.listen': 'לשמוע',
    'letters.listening': 'מאזין...',
    
    // Common
    'common.loading': 'טוען...',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('he'); // Default to Hebrew

  useEffect(() => {
    // Always use Hebrew - no English option
    setLanguageState('he');
    localStorage.setItem('language', 'he');
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    // Set document direction for RTL
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'he';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};





