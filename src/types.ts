export interface WordCaption {
  word: string;
  start: number; // in seconds
  end: number;   // in seconds
}

export type CaptionStyle = 'tiktok' | 'minimal' | 'bold_yellow' | 'gradient';

export interface Clip {
  id: string;
  title: string;
  startTime: number; // seconds
  endTime: number;   // seconds
  duration: number;  // seconds
  hookReason: string;
  transcriptWords: WordCaption[];
  captionEnabled: boolean;
  captionStyle: CaptionStyle;
  reframingX: number; // 0 to 100 percentage offset for 9:16 vertical crop
  videoUrl: string;
  thumbnailUrl: string;
  aspectRatio: '9:16';
}

export type ProjectStatus = 
  | 'queued' 
  | 'transcribing' 
  | 'finding_highlights' 
  | 'reframing' 
  | 'captioning' 
  | 'completed' 
  | 'failed';

export interface Project {
  id: string;
  title: string;
  sourceType: 'youtube' | 'upload';
  sourceUrl: string;
  originalFileName?: string;
  duration: number; // seconds
  createdAt: string;
  status: ProjectStatus;
  progressPercent: number;
  currentStepText: string;
  clips: Clip[];
  clipCount: 3 | 5 | 10;
  tone: string;
}

export interface UserAccount {
  name: string;
  email: string;
  tier: 'free' | 'pro' | 'admin';
  videosUsed: number;
  videosLimit: number;
  creditsRemaining: number;
  isAdmin?: boolean;
}

export interface DemoPreset {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  youtubeUrl: string;
  description: string;
}
