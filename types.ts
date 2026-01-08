export type VideoTheme = 'Legs' | 'Glutes' | 'Abs' | 'HIIT' | 'Body' | 'Morning';
export type VideoStatus = 'pending' | 'producing' | 'edited' | 'published';
export type VideoType = 'short' | 'medio' | 'longo';

export interface ReferenceVideo {
  id: string;
  metric: string;
  title: string;
  link: string;
  studyTip: string;
}

export interface VideoReferences {
  hook?: ReferenceVideo;
  thumbnail?: ReferenceVideo;
  retention?: ReferenceVideo;
}

export interface ProductionData {
  thumbnailIdea: string;
  musicStyle: string;
  tags: string[];
  publishTime: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface VideoData {
  id: string;
  dateStr: string;
  dayOfWeek: string;
  fullDate: string;
  theme: VideoTheme;
  categoryTheme: string;
  type: VideoType; // Added field
  title: string;
  estimatedTime: string;
  
  tasks: string[];
  
  references: VideoReferences;
  
  production: ProductionData;
  status: VideoStatus;
  checklist: ChecklistItem[];
}

export interface AppState {
  videos: VideoData[];
  darkMode: boolean;
}