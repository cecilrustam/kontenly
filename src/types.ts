export type Platform = 'Instagram' | 'TikTok' | 'YouTube';

export type ContentStatus = 'To Do' | 'In Progress' | 'Published';

export type AppTab = 'dashboard' | 'kalender' | 'konten' | 'monitor' | 'laporan';

export type AppRoute =
  | 'landing'
  | 'register'
  | 'login'
  | AppTab;

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface ContentItem {
  id: string;
  userId: string;
  title: string;
  caption: string;
  platform: Platform;
  status: ContentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ScheduleItem {
  id: string;
  userId: string;
  contentId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  platform: Platform;
  createdAt: string;
  updatedAt: string;
}

export interface MonitoringRecord {
  id: string;
  userId: string;
  contentId: string;
  recordedDate: string; // YYYY-MM-DD
  views: number;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  updatedAt: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}
