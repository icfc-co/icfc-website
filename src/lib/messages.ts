// Contact messages inbox (/admin/messages): shared labels and types (browser-safe).

export type MessageStatus = 'new' | 'seen' | 'closed';

export const MESSAGE_STATUSES: { value: MessageStatus; label: string; dot: string; badge: string }[] = [
  { value: 'new', label: 'New', dot: 'bg-blue-500', badge: 'bg-blue-100 text-blue-800' },
  { value: 'seen', label: 'Seen', dot: 'bg-amber-400', badge: 'bg-amber-100 text-amber-800' },
  { value: 'closed', label: 'Done', dot: 'bg-green-600', badge: 'bg-green-100 text-green-800' },
];
export const statusInfo = (s: string) => MESSAGE_STATUSES.find((x) => x.value === s) ?? MESSAGE_STATUSES[0];

// Reasons offered on the contact form
export const MESSAGE_REASONS: { value: string; label: string }[] = [
  { value: 'general', label: 'General' },
  { value: 'membership', label: 'Membership' },
  { value: 'donation', label: 'Donations / Receipts' },
  { value: 'school', label: 'School / Classes' },
  { value: 'volunteer', label: 'Volunteering' },
  { value: 'event', label: 'Events / Facility' },
  { value: 'other', label: 'Other' },
];
export const reasonLabel = (r: string) => MESSAGE_REASONS.find((x) => x.value === r)?.label ?? r;

export type ContactMessage = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  reason: string;
  subject: string;
  message: string;
  status: MessageStatus;
  notes: string | null;
  archived_at: string | null;
  last_replied_at: string | null;
};

export type MessageReply = {
  id: string;
  created_at: string;
  sent_by_name: string | null;
  to_email: string;
  cc: string[] | null;
  subject: string;
  body: string;
  status: 'sent' | 'failed';
  error: string | null;
};

/** "5m", "3h", "Yesterday", "Nov 12", "Nov 12, 2025" */
export function timeAgo(iso: string, now = Date.now()) {
  const d = new Date(iso);
  const mins = Math.floor((now - d.getTime()) / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  if (hrs < 48) return 'Yesterday';
  const sameYear = d.getFullYear() === new Date(now).getFullYear();
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) });
}
