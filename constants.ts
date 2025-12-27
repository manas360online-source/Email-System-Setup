
import { EmailStatus, TemplateCategory, EmailTemplate, EmailLog, ChartData } from './types';

export const MOCK_CHART_DATA: ChartData[] = [
  { name: 'Mon', sent: 4000, delivered: 3950, opened: 2400, bounced: 50 },
  { name: 'Tue', sent: 3000, delivered: 2980, opened: 1398, bounced: 20 },
  { name: 'Wed', sent: 2000, delivered: 1980, opened: 980, bounced: 20 },
  { name: 'Thu', sent: 2780, delivered: 2750, opened: 1908, bounced: 30 },
  { name: 'Fri', sent: 1890, delivered: 1880, opened: 1200, bounced: 10 },
  { name: 'Sat', sent: 2390, delivered: 2350, opened: 1500, bounced: 40 },
  { name: 'Sun', sent: 3490, delivered: 3450, opened: 2100, bounced: 40 },
];

export const MOCK_TEMPLATES: EmailTemplate[] = [
  { 
    id: '1', 
    name: 'Welcome Email', 
    filename: 'welcome.html', 
    subject: 'Welcome to the Platform!', 
    category: TemplateCategory.AUTH, 
    lastUpdated: '2 days ago', 
    previewText: 'We are thrilled to have you onboard...', 
    content: '<div style="font-family: sans-serif; padding: 20px;"><h1>Welcome, {{user.firstName}}!</h1><p>We\'re so glad you\'re here. Get started by exploring your dashboard.</p><div style="margin: 20px 0;"><a href="{{action.link}}" style="background: #4178BE; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none;">Launch Dashboard</a></div><p>Best,<br>{{company.name}} Team</p></div>',
    trackingConfig: { trackOpens: true, trackClicks: true, trackUnsubscribes: false, utmSource: 'welcome_series' }
  },
  { 
    id: '2', 
    name: 'Verify Email', 
    filename: 'verify.html', 
    subject: 'Verify your email address', 
    category: TemplateCategory.AUTH, 
    lastUpdated: '1 week ago', 
    previewText: 'Please click the link below to verify...', 
    content: '<div style="font-family: sans-serif; text-align: center;"><h2>Verify your account</h2><p>Click below to confirm your email address.</p><a href="{{action.link}}" style="display: inline-block; padding: 10px 20px; background: #7EB3B2; color: white; border-radius: 5px;">Verify Now</a></div>',
    trackingConfig: { trackOpens: true, trackClicks: true, trackUnsubscribes: false, utmSource: 'auth' }
  },
  { id: '3', name: 'Reset Password', filename: 'reset-password.html', subject: 'Reset your password', category: TemplateCategory.AUTH, lastUpdated: '3 days ago', previewText: 'Trouble signing in? Resetting is easy.', content: '<p>You requested a password reset. If this wasn\'t you, please ignore this email.</p><a href="{{action.link}}">Reset My Password</a>' },
  { id: '4', name: 'Session Reminder', filename: 'session-reminder.html', subject: 'Upcoming Session Reminder', category: TemplateCategory.SESSIONS, lastUpdated: '1 day ago', previewText: 'Don\'t forget your session starts in 1 hour.', content: '<h3>Reminder: Session Starts Soon</h3><p>Hi {{user.firstName}}, your session is scheduled to begin in 60 minutes.</p>' },
  { id: '5', name: 'Session Completed', filename: 'session-completed.html', subject: 'How was your session?', category: TemplateCategory.SESSIONS, lastUpdated: '2 hours ago', previewText: 'We would love to hear your feedback.', content: '<h3>Great work today!</h3><p>You have successfully completed your session. How would you rate it?</p>' },
  { 
    id: '10', 
    name: 'Certificate Earned', 
    filename: 'certificate.html', 
    subject: 'Congratulations! Your Certificate is Ready', 
    category: TemplateCategory.SESSIONS, 
    lastUpdated: 'Just now', 
    previewText: 'You have earned a new achievement.', 
    content: '<div style="border: 4px double #7EB3B2; padding: 40px; text-align: center; font-family: serif;"><h1>Certificate of Achievement</h1><p>This is to certify that</p><h2>{{user.name}}</h2><p>has successfully completed the curriculum.</p><br><a href="{{certificate.url}}" style="color: #4178BE;">Download PDF</a></div>' 
  },
  { id: '6', name: 'Payment Success', filename: 'payment-success.html', subject: 'Receipt for your payment', category: TemplateCategory.PAYMENTS, lastUpdated: '5 days ago', previewText: 'Thank you for your purchase. Here is your receipt.', content: '<h1>Payment Received</h1><p>Thank you for your trust. Your order is being processed.</p>' },
  { id: '7', name: 'Payment Failed', filename: 'payment-failed.html', subject: 'Action Required: Payment Failed', category: TemplateCategory.PAYMENTS, lastUpdated: '1 month ago', previewText: 'We were unable to process your payment.', content: '<h1>Payment Declined</h1><p>Your recent payment was unsuccessful. Please update your billing info.</p>' },
  { 
    id: '8', 
    name: 'Weekly Digest', 
    filename: 'weekly-digest.html', 
    subject: 'Your Weekly Summary', 
    category: TemplateCategory.MARKETING, 
    lastUpdated: '12 hours ago', 
    previewText: 'Here is what happened this week...', 
    content: '<h1>Your Weekly Activity</h1><p>You spent 4 hours in the app this week. Keep up the momentum!</p><p style="font-size: 12px; color: #999;">If you no longer wish to receive these, <a href="{{unsubscribe.url}}">unsubscribe here</a>.</p>',
    trackingConfig: { trackOpens: true, trackClicks: true, trackUnsubscribes: true, utmSource: 'newsletter' }
  },
  { id: '9', name: 'Re-engagement', filename: 're-engagement.html', subject: 'We miss you!', category: TemplateCategory.MARKETING, lastUpdated: '4 days ago', previewText: 'Come back and see what\'s new.', content: '<h1>It\'s been a while...</h1><p>We haven\'t seen you in a few weeks. Here is a 20% discount code just for you: <b>WELCOMEBACK</b></p>' },
  { 
    id: '11', 
    name: 'Subscription Expiry', 
    filename: 'expiry.html', 
    subject: 'Your plan is expiring soon', 
    category: TemplateCategory.PAYMENTS, 
    lastUpdated: '1 hour ago', 
    previewText: 'Renew now to keep your access.', 
    content: '<h1>Don\'t lose access</h1><p>Your current subscription is set to expire in 3 days. Renew now to avoid interruption.</p><a href="{{billing.url}}">Renew Plan</a>' 
  },
];

export const MOCK_LOGS: EmailLog[] = [
  { id: 'msg_7f2k', recipient: 'sarah.j@example.com', subject: 'Welcome to the Platform!', template: 'welcome.html', status: EmailStatus.DELIVERED, sentAt: '2 minutes ago', provider: 'Postmark', device: 'Desktop', isOpened: true, openedAt: '1 minute ago' },
  { id: 'msg_9a1p', recipient: 'mike.ross@pearson.com', subject: 'Verify your email address', template: 'verify.html', status: EmailStatus.OPENED, sentAt: '15 minutes ago', provider: 'Postmark', device: 'Mobile', isOpened: true, openedAt: '10 minutes ago' },
  { id: 'msg_k8l2', recipient: 'charlie@bounce.me', subject: 'Weekly Digest', template: 'weekly-digest.html', status: EmailStatus.BOUNCED, sentAt: '1 hour ago', provider: 'Postmark', device: 'Desktop' },
  { id: 'msg_x1y2', recipient: 'diana@cloud.net', subject: 'Payment Success', template: 'payment-success.html', status: EmailStatus.CLICKED, sentAt: '3 hours ago', provider: 'Postmark', device: 'Mobile', isOpened: true, isClicked: true, openedAt: '2 hours ago', clickedAt: '2 hours ago' },
  { id: 'msg_p3q4', recipient: 'ethan@dev.io', subject: 'Session Reminder', template: 'session-reminder.html', status: EmailStatus.DELIVERED, sentAt: '5 hours ago', provider: 'Postmark', device: 'Tablet' },
  { id: 'msg_f5g6', recipient: 'frank@old.edu', subject: 'Subscription Expiry', template: 're-engagement.html', status: EmailStatus.FAILED, sentAt: 'Yesterday', provider: 'Postmark', device: 'Desktop' },
];
