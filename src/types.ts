export type SpatialRoomId = 'foyer' | 'hall1' | 'lotus' | 'lounge' | 'vault';

export interface SpatialRoomConfig {
  id: SpatialRoomId;
  name: string;
  subtitle: string;
  description: string;
  cameraPosition: [number, number, number];
  cameraLookAt: [number, number, number];
  accentColor: string;
}

export interface IngestedDocument {
  id: string;
  title: string;
  filename: string;
  category: string;
  summary: string;
  content: string;
  wordCount: number;
  ingestedAt: string;
  clearance: 'Public' | 'Restricted' | 'Classified Level-4';
  spatialRoom: SpatialRoomId;
  spatialPosition: [number, number, number];
  tags: string[];
}

export interface SoftwareReleaseItem {

  id: string;
  name: string;
  category: 'Desktop Tool' | 'Protocol / CLI' | 'WebGL Spatial' | 'Mobile App';
  status: 'Alpha Testing' | 'Q4 2026 Beta' | 'Private Preview';
  description: string;
  version: string;
}

export interface SoftwareSubscriber {
  email: string;
  interests: string[];
  registeredAt: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  isRedacted?: boolean;
  redactionLevel?: 'LEVEL_1_CAUTION' | 'LEVEL_4_PROPRIETARY_EMBARGO' | 'LEVEL_5_SOVEREIGN_CIPHER';
  redactionNotice?: string;
  paragraphs: string[];
}

export interface BookChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  clearance: 'Public Dispatch' | 'Theoretical Foundation' | 'Sovereign Protocol' | 'Classified Invariant';
  summary: string;
  audioVoiceoverCue?: string;
  sections: ChapterSection[];
}

export interface RedactedSecret {
  id: string;
  codename: string;
  chapterRef: string;
  title: string;
  clearanceLevel: string;
  sha256Hash: string;
  rationale: string;
  publicExcerpt: string;
  embargoStatus: string;
}

export interface PricingEdition {
  id: string;
  name: string;
  badge?: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
  formatIncludes: string[];
}

export interface SecretaryBotMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actionTag?: string;
}

export type ReaderTheme = 'obsidian' | 'sepia' | 'oceanic';
export type ReaderFont = 'serif' | 'sans' | 'mono';
export type ReaderFontSize = 'normal' | 'large' | 'xlarge';
