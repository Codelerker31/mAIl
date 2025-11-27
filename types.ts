
export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}

export type ViewState = 'dashboard' | 'prioritization' | 'profile';

export interface EmailData {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  hasAttachment?: boolean;
  isHistorical?: boolean;
}

export interface AIAnalysis {
  emailId: string;
  summary: string;
  replyTidbit: string;
  isImportant: boolean;
  importanceReason?: string;
  funMessage?: string;
  score?: number; // 0-10 score for importance
}

export interface EnrichedEmail extends EmailData {
  analysis?: AIAnalysis;
}

export interface PriorityRules {
  senderWeight: number; // 1-10
  contextWeight: number; // 1-10
  urgencyWeight: number; // 1-10
  attachmentWeight: number; // 1-10
  preferredDomainType: string; // "Corporate", "Personal", "All"
}

export interface LearningPreferences {
  behavioralAnalysis: boolean;
  interactionTracking: boolean;
  responsePatterns: boolean;
  timeBasedLearning: boolean;
}

export interface Account {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  title?: string;
}

export interface NotificationContent {
  includeSender: boolean;
  includeSubject: boolean;
  includeSummary: boolean;
  includeActions: boolean;
}

export interface UserSettings {
  isPro: boolean;
  priorityRules: PriorityRules;
  learning: LearningPreferences;
  importantSenders: string[];
  importantKeywords: string[];
  connectedAccounts: Account[];
  dataRetentionDays: number;
  notificationContent: NotificationContent;
}

export interface AIMetrics {
  emailsAnalyzed: number;
  timeSavedMinutes: number;
  actionsAutomated: number;
  accuracyScore: number;
}
