export enum AppView {
  HOME = 'HOME',
  QUIZ = 'QUIZ',
  EMERGENCY = 'EMERGENCY',
  RESULTS = 'RESULTS',
  WISHLIST = 'WISHLIST'
}

export interface GiftSuggestion {
  name: string;
  description: string;
  priceRange: string;
  reason: string;
  searchQuery: string;
  category: string;
}

export interface UserPreferences {
  recipientRelation?: string;
  age?: number;
  gender?: string;
  interests?: string[];
  occasion?: string;
  budget?: string;
  mood?: string;
  giftType?: 'physical' | 'experience' | 'digital';
  ecoFriendly?: boolean;
}

export interface QuizState {
  step: number;
  preferences: UserPreferences;
}
