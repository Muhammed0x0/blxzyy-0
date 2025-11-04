
export interface Challenge {
  question: string;
  answer: string;
}

export interface Briefing {
  weather: string;
  news: string;
  quote: string;
}

export type AlarmState = 'idle' | 'set' | 'ringing' | 'dismissed';
