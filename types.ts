
export interface User {
  name: string;
  points: number;
  level: number;
}

export interface AdhkarItem {
  id: number;
  text: string;
  count: number;
  description: string;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
}

export interface Story {
  id: string;
  title: string;
  content: string;
  duration: string;
  category: string;
  icon: string;
  likes: number;
  comments: string[];
}

export enum AppSection {
  HOME = 'home',
  QURAN = 'quran',
  ADHKAR = 'adhkar',
  DIALECT = 'dialect',
  TOOLS = 'tools',
  PRAYER_TUTORIAL = 'prayer_tutorial',
  RADIO = 'radio'
}
