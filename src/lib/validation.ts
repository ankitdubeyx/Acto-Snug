import { z } from 'zod';
import { ENQUIRY_CONTENT } from '@/data/pages';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  subject: z.string().trim().min(2, 'Please add a subject.').max(160, 'Subject is too long.'),
  message: z.string().trim().max(4000, 'Message must be 4000 characters or fewer.').optional().default(''),
  website: z.string().optional().default(''),
  startedAt: z.number().int().positive(),
  turnstileToken: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120, 'Name is too long.'),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s\-+()]/g, '').replace(/^91(?=\d{10}$)/, ''))
    .refine((v) => /^[6-9]\d{9}$/.test(v), 'Please enter a valid 10-digit Indian mobile number.'),
  preferredCallTime: z.string().trim().max(100).optional().default(''),
  eventType: z
    .string()
    .trim()
    .refine((v) => ENQUIRY_CONTENT.eventTypes.includes(v), 'Please select a valid event type.'),
  services: z
    .array(z.string().trim())
    .max(20)
    .refine(
      (list) => list.every((item) => ENQUIRY_CONTENT.services.includes(item)),
      'One or more selected services are invalid.',
    )
    .default([]),
  website: z.string().optional().default(''),
  startedAt: z.number().int().positive(),
  turnstileToken: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function checkTimingSpam(startedAt: number, minMs = 2500): boolean {
  const elapsed = Date.now() - startedAt;
  return elapsed < minMs;
}
