export type OccasionId =
  | 'birthday'
  | 'love'
  | 'mothers_day'
  | 'fathers_day'
  | 'congratulations'
  | 'wedding'
  | 'religious'
  | 'friendship'
  | 'just_because'
  | 'other';

export type ThemeId =
  | 'elegant'
  | 'festive'
  | 'romantic'
  | 'soft'
  | 'modern'
  | 'letter'
  | 'teranga_gold'
  | 'night_sky';

export type LanguageCode = 'fr' | 'fr_wo' | 'wo' | 'en';

export type ToneId =
  | 'emotional'
  | 'funny'
  | 'affectionate'
  | 'playful'
  | 'respectful'
  | 'elegant';

export type AnimationType =
  | 'envelope'
  | 'gift'
  | 'letter'
  | 'card_3d'
  | 'magic_box';

export type PhotoLayout = 'polaroid' | 'header' | 'circle';

export interface OccasionOption {
  id: OccasionId;
  label: string;
  emoji: string;
  description: string;
  defaultTitle: string;
  defaultPlaceholders: string[];
}

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  isPremium?: boolean;
  bgGradient: string;
  cardBg: string;
  cardBorder: string;
  textColor: string;
  accentColor: string;
  stampColor: string;
  tagColor: string;
  previewBg: string;
}

export interface LanguageOption {
  id: LanguageCode;
  label: string;
  flag: string;
  sublabel: string;
}

export interface ToneOption {
  id: ToneId;
  label: string;
  emoji: string;
  description: string;
}

export interface AnimationOption {
  id: AnimationType;
  label: string;
  emoji: string;
  description: string;
}

export interface CardData {
  id: string;
  occasion: OccasionId;
  theme: ThemeId;
  language: LanguageCode;
  tone: ToneId;
  recipientName: string;
  senderName: string;
  message: string;
  originalMessage?: string;
  photoUrl?: string;
  photoLayout: PhotoLayout;
  animation: AnimationType;
  isPremium?: boolean;
  createdAt: number;
  expiresAt?: number;
  views: number;
  openedAt?: number;
  reactions?: Record<string, number>;
}

export interface AIImproveResponse {
  improvedMessage: string;
  shortVersion: string;
  emotionalVersion: string;
  funnyVersion: string;
  wolofTouch?: string;
}
