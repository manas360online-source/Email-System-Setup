export enum EmailStatus {
  DELIVERED = 'Delivered',
  PENDING = 'Pending',
  BOUNCED = 'Bounced',
  FAILED = 'Failed',
  OPENED = 'Opened',
  CLICKED = 'Clicked'
}

export enum TemplateCategory {
  AUTH = 'auth',
  SESSIONS = 'sessions',
  PAYMENTS = 'payments',
  MARKETING = 'marketing'
}

export interface TrackingConfig {
  trackOpens: boolean;
  trackClicks: boolean;
  trackUnsubscribes: boolean;
  utmSource: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  filename: string;
  subject: string;
  category: TemplateCategory;
  lastUpdated: string;
  previewText: string;
  content: string;
  trackingConfig?: TrackingConfig;
}

export interface EmailLog {
  id: string;
  recipient: string;
  subject: string;
  template: string;
  status: EmailStatus;
  sentAt: string;
  provider: 'SendGrid' | 'Postmark' | 'AWS SES';
  device?: 'Desktop' | 'Mobile' | 'Tablet';
  isOpened?: boolean;
  isClicked?: boolean;
  openedAt?: string;
  clickedAt?: string;
}

export interface ChartData {
  name: string;
  sent: number;
  delivered: number;
  opened: number;
  bounced: number;
}

export interface ProviderConfig {
  provider: 'SendGrid' | 'Postmark' | 'AWS SES';
  apiKey: string;
  fromEmail: string;
  webhookUrl: string;
}