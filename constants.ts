
import { EmailData, UserSettings, AIMetrics } from './types';

export const MOCK_METRICS: AIMetrics = {
  emailsAnalyzed: 1247,
  timeSavedMinutes: 340, // approx 5.5 hours
  actionsAutomated: 89,
  accuracyScore: 94
};

// Default User Settings
export const DEFAULT_SETTINGS: UserSettings = {
  isPro: true, 
  priorityRules: {
    senderWeight: 7,
    contextWeight: 6,
    urgencyWeight: 8,
    attachmentWeight: 5,
    preferredDomainType: 'Corporate'
  },
  learning: {
    behavioralAnalysis: true,
    interactionTracking: true,
    responsePatterns: true,
    timeBasedLearning: false
  },
  importantSenders: ['boss@techcorp.com', 'client@bigbiz.com'],
  importantKeywords: ['Urgent', 'Invoice', 'Project Alpha', 'Budget'],
  connectedAccounts: [
    {
      id: 'acc_1',
      name: 'John Doe',
      email: 'john.doe@techcorp.com',
      title: 'Product Manager',
      avatarUrl: 'https://picsum.photos/200?random=1'
    },
    {
      id: 'acc_2',
      name: 'John Doe (Personal)',
      email: 'johnny.d@gmail.com',
      title: 'Personal',
      avatarUrl: 'https://picsum.photos/200?random=2'
    }
  ],
  dataRetentionDays: 30,
  notificationContent: {
    includeSender: true,
    includeSubject: true,
    includeSummary: true,
    includeActions: false
  }
};

export const MOCK_EMAILS: EmailData[] = [
  {
    id: 'e1',
    senderName: 'Michael Chen',
    senderEmail: 'michael.chen@techcorp.com',
    subject: 'Q4 Budget Review Meeting - Action Required',
    body: 'Michael requests your attendance at the Q4 budget review meeting scheduled for next Tuesday at 2 PM. He needs your department\'s financial projections and asks you to prepare a 10-minute presentation on cost optimization strategies.',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    isRead: false,
    hasAttachment: true
  },
  {
    id: 'e2',
    senderName: 'Jennifer Martinez',
    senderEmail: 'jennifer.martinez@clientco.com',
    subject: 'Project Milestone Update - Phase 2 Complete',
    body: 'Jennifer confirms that Phase 2 of the project has been completed successfully. She highlights three key achievements and mentions that the team is ready to begin Phase 3 pending your approval of the updated timeline.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    isRead: false,
    hasAttachment: false
  },
  {
    id: 'e3',
    senderName: 'Robert Kim',
    senderEmail: 'robert.kim@partner.com',
    subject: 'Partnership Proposal - Strategic Collaboration',
    body: 'Robert proposes a strategic partnership between your companies focusing on joint marketing initiatives. He outlines potential benefits, resource sharing models, and suggests a call next week to discuss feasibility.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
    isRead: true,
    hasAttachment: true
  },
  {
    id: 'e4',
    senderName: 'David Thompson',
    senderEmail: 'david.thompson@vendor.com',
    subject: 'Invoice #2024-1156 - Payment Due',
    body: 'Attached is the invoice for services rendered in October. Please process payment by the 15th to avoid late fees.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isRead: true,
    hasAttachment: true
  },
  {
    id: 'e5',
    senderName: 'Emma Wilson',
    senderEmail: 'emma.w@gmail.com',
    subject: 'Weekend Plans',
    body: 'Hey! Are you free this Saturday? Thought we could catch up over coffee and discuss the new book club.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    isRead: true,
    hasAttachment: false
  },
  {
    id: 'e6',
    senderName: 'LinkedIn Notifications',
    senderEmail: 'notifications@linkedin.com',
    subject: 'You appeared in 5 searches this week',
    body: 'See who is looking at your profile. 3 people from TechCorp viewed your profile.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    isRead: true,
    hasAttachment: false
  }
];

export const MOCK_HISTORICAL_EMAILS: EmailData[] = [
  {
    id: 'h1',
    senderName: 'Sarah Jenkins',
    senderEmail: 'sarah.j@oldclient.com',
    subject: 'Contract Renewal Q3 2024',
    body: 'Just touching base regarding the contract renewal coming up next month.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
    isRead: true,
    hasAttachment: true,
    isHistorical: true
  },
  {
    id: 'h2',
    senderName: 'HR Department',
    senderEmail: 'hr@techcorp.com',
    subject: 'Policy Update: Remote Work',
    body: 'Please review the attached updated policy regarding remote work days effective next month.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
    isRead: true,
    hasAttachment: false,
    isHistorical: true
  },
  {
    id: 'h3',
    senderName: 'Amazon Orders',
    senderEmail: 'orders@amazon.com',
    subject: 'Your order has shipped',
    body: 'Your package containing "Wireless Mouse" is on the way.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8), // 8 days ago
    isRead: true,
    hasAttachment: false,
    isHistorical: true
  }
];

export const NEW_INCOMING_EMAIL: EmailData = {
  id: 'new_1',
  senderName: 'CEO Office',
  senderEmail: 'executive@techcorp.com',
  subject: 'URGENT: Town Hall Meeting Changed',
  body: 'The town hall meeting has been moved to 3 PM today due to an urgent client visit. Attendance is mandatory for all department heads.',
  timestamp: new Date(),
  isRead: false,
  hasAttachment: false
};
