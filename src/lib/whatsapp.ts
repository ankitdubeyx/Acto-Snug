import { SITE } from '@/data/site';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/91${SITE.phone.raw}?text=${encodeURIComponent(message)}`;
}

export function formatContactWhatsAppMessage(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const lines = [
    'Hi Acto Snug team, I have a query:',
    '',
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Subject: ${fields.subject}`,
  ];
  if (fields.message.trim()) {
    lines.push('', `Message: ${fields.message.trim()}`);
  }
  return lines.join('\n');
}

export function formatEnquiryWhatsAppMessage(fields: {
  fullName: string;
  mobile: string;
  preferredCallTime: string;
  eventType: string;
  services: string[];
}): string {
  const lines = [
    'Hi Acto Snug team, I would like to enquire about an event:',
    '',
    `Full Name: ${fields.fullName}`,
    `Mobile Number: +91 ${fields.mobile}`,
    `Event Type: ${fields.eventType}`,
  ];
  if (fields.preferredCallTime.trim()) {
    lines.push(`Best Date & Time to Call: ${fields.preferredCallTime.trim()}`);
  }
  if (fields.services.length > 0) {
    lines.push(`Services Required: ${fields.services.join(', ')}`);
  }
  return lines.join('\n');
}
