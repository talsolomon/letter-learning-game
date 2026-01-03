import { Letter } from '../types';

// Map of Hebrew letters to their emoji representations
export const letterEmojis: Record<string, string> = {
  'א': '🦁', // אריה
  'ב': '🏠', // בית
  'ג': '🐪', // גמל
  'ד': '🐟', // דג
  'ה': '⛰️', // הר
  'ו': '🪟', // וילון
  'ז': '🦓', // זברה
  'ח': '🐱', // חתול
  'ט': '🦚', // טווס
  'י': '🌊', // ים
  'כ': '🐕', // כלב
  'ל': '❤️', // לב
  'מ': '💧', // מים
  'נ': '🐍', // נחש
  'ס': '🐴', // סוס
  'ע': '🌳', // עץ
  'פ': '🐘', // פיל
  'צ': '🐦', // ציפור
  'ק': '🐵', // קוף
  'ר': '🤖', // רובוט
  'ש': '☀️', // שמש
  'ת': '🍎', // תפוח
};

export const hebrewLetters: Letter[] = [
  {
    type: 'letter',
    name: 'אות א',
    character: 'א',
    upperCase: 'א',
    lowerCase: 'א',
    phonetic: 'אלף',
    example: 'אריה מתחיל באות א',
    funFact: 'א היא האות הראשונה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ב',
    character: 'ב',
    upperCase: 'ב',
    lowerCase: 'ב',
    phonetic: 'בית',
    example: 'בית מתחיל באות ב',
    funFact: 'ב היא האות השנייה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ג',
    character: 'ג',
    upperCase: 'ג',
    lowerCase: 'ג',
    phonetic: 'גימל',
    example: 'גמל מתחיל באות ג',
    funFact: 'ג היא האות השלישית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ד',
    character: 'ד',
    upperCase: 'ד',
    lowerCase: 'ד',
    phonetic: 'דלת',
    example: 'דג מתחיל באות ד',
    funFact: 'ד היא האות הרביעית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ה',
    character: 'ה',
    upperCase: 'ה',
    lowerCase: 'ה',
    phonetic: 'הא',
    example: 'הר מתחיל באות ה',
    funFact: 'ה היא האות החמישית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ו',
    character: 'ו',
    upperCase: 'ו',
    lowerCase: 'ו',
    phonetic: 'ויו',
    example: 'וילון מתחיל באות ו',
    funFact: 'ו היא האות השישית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ז',
    character: 'ז',
    upperCase: 'ז',
    lowerCase: 'ז',
    phonetic: 'זין',
    example: 'זברה מתחיל באות ז',
    funFact: 'ז היא האות השביעית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ח',
    character: 'ח',
    upperCase: 'ח',
    lowerCase: 'ח',
    phonetic: 'חית',
    example: 'חתול מתחיל באות ח',
    funFact: 'ח היא האות השמינית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ט',
    character: 'ט',
    upperCase: 'ט',
    lowerCase: 'ט',
    phonetic: 'טית',
    example: 'טווס מתחיל באות ט',
    funFact: 'ט היא האות התשיעית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות י',
    character: 'י',
    upperCase: 'י',
    lowerCase: 'י',
    phonetic: 'יוד',
    example: 'ים מתחיל באות י',
    funFact: 'י היא האות העשירית באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות כ',
    character: 'כ',
    upperCase: 'כ',
    lowerCase: 'כ',
    phonetic: 'כף',
    example: 'כלב מתחיל באות כ',
    funFact: 'כ היא האות האחת עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ל',
    character: 'ל',
    upperCase: 'ל',
    lowerCase: 'ל',
    phonetic: 'למד',
    example: 'לב מתחיל באות ל',
    funFact: 'ל היא האות השתים עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות מ',
    character: 'מ',
    upperCase: 'מ',
    lowerCase: 'מ',
    phonetic: 'מם',
    example: 'מים מתחיל באות מ',
    funFact: 'מ היא האות השלוש עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות נ',
    character: 'נ',
    upperCase: 'נ',
    lowerCase: 'נ',
    phonetic: 'נון',
    example: 'נחש מתחיל באות נ',
    funFact: 'נ היא האות הארבע עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ס',
    character: 'ס',
    upperCase: 'ס',
    lowerCase: 'ס',
    phonetic: 'סמך',
    example: 'סוס מתחיל באות ס',
    funFact: 'ס היא האות החמש עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ע',
    character: 'ע',
    upperCase: 'ע',
    lowerCase: 'ע',
    phonetic: 'עין',
    example: 'עץ מתחיל באות ע',
    funFact: 'ע היא האות השש עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות פ',
    character: 'פ',
    upperCase: 'פ',
    lowerCase: 'פ',
    phonetic: 'פא',
    example: 'פיל מתחיל באות פ',
    funFact: 'פ היא האות השבע עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות צ',
    character: 'צ',
    upperCase: 'צ',
    lowerCase: 'צ',
    phonetic: 'צדי',
    example: 'ציפור מתחיל באות צ',
    funFact: 'צ היא האות השמונה עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ק',
    character: 'ק',
    upperCase: 'ק',
    lowerCase: 'ק',
    phonetic: 'קוף',
    example: 'קוף מתחיל באות ק',
    funFact: 'ק היא האות התשע עשרה באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ר',
    character: 'ר',
    upperCase: 'ר',
    lowerCase: 'ר',
    phonetic: 'ריש',
    example: 'רובוט מתחיל באות ר',
    funFact: 'ר היא האות העשרים באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ש',
    character: 'ש',
    upperCase: 'ש',
    lowerCase: 'ש',
    phonetic: 'שין',
    example: 'שמש מתחיל באות ש',
    funFact: 'ש היא האות העשרים ואחת באלפבית העברי!',
  },
  {
    type: 'letter',
    name: 'אות ת',
    character: 'ת',
    upperCase: 'ת',
    lowerCase: 'ת',
    phonetic: 'תיו',
    example: 'תפוח מתחיל באות ת',
    funFact: 'ת היא האות האחרונה באלפבית העברי!',
  },
];

