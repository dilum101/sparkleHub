import emailjs from '@emailjs/browser';

/**
 * Sends a website enquiry through EmailJS (cleaning + Studios forms):
 *  1. the notification to PRIMEORA — awaited, so the form can show success/error;
 *  2. the auto-reply to the customer — in the background.
 *
 * One shared auto-reply template serves both businesses: the wording that
 * differs is sent as variables below (see docs/emailjs-auto-reply.html).
 *
 * EmailJS rejects more than ~1 request per second (HTTP 429), so sending the
 * auto-reply straight after the notification used to fail silently. We wait a
 * little first, and retry once if EmailJS still says "too many requests".
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const AUTO_REPLY_DELAY_MS = 1500;
const RETRY_DELAY_MS = 3000;

export type Brand = 'cleaning' | 'studios';

/** Business-specific wording for the shared email templates ({{business}}, {{intro}}, …). */
const BRANDS: Record<Brand, Record<string, string>> = {
  cleaning: {
    business: 'PRIMEORA Cleaning',
    business_tagline: 'Home Cleaning · Melbourne',
    badge: 'Quote Request Received',
    intro:
      'a member of our team will be in touch within a few hours to discuss your clean and provide a clear, upfront quote.',
    location_label: 'Suburb',
    step_1: 'We review your request and prepare a tailored quote for your property.',
    step_2: 'One of our team contacts you — usually within a few hours.',
    step_3: 'We confirm your booking and arrive on time, fully equipped, ready to deliver the prime standard.',
    signoff: 'We look forward to delivering the prime standard for your home.',
    site_url: 'https://primeora.com.au/cleaning',
    site_label: 'primeora.com.au/cleaning',
    contact_phone: '0481 585 990',
    contact_phone_href: 'tel:+61481585990',
    contact_email: 'info@primeora.com.au',
  },
  studios: {
    business: 'PRIMEORA Studios',
    business_tagline: 'Photography & Videography · Melbourne',
    badge: 'Session Enquiry Received',
    intro:
      'we’ll be in touch within one business day with availability, ideas for your shoot and a clear, tailored quote.',
    location_label: 'Location',
    step_1: 'We review your enquiry and put together ideas and a tailored quote for your shoot.',
    step_2: 'We get in touch — usually within one business day — to talk through the details.',
    step_3: 'We lock in your date and arrive prepared to capture your story, beautifully.',
    signoff: 'We can’t wait to capture your story.',
    site_url: 'https://primeora.com.au/photography',
    site_label: 'primeora.com.au/photography',
    // TODO: change if PRIMEORA Studios gets its own phone/email (also in features/photography/data.ts).
    contact_phone: '0481 585 990',
    contact_phone_href: 'tel:+61481585990',
    contact_email: 'info@primeora.com.au',
  },
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const status = (err: unknown) => (err as { status?: number } | null)?.status;

export async function sendEnquiry(
  brand: Brand,
  form: Record<string, string>,
  templates: { notify: string; autoReply?: string },
): Promise<void> {
  const payload = { ...BRANDS[brand], year: String(new Date().getFullYear()), ...form };
  await emailjs.send(SERVICE_ID, templates.notify, payload, PUBLIC_KEY);

  if (templates.autoReply) void sendAutoReply(templates.autoReply, payload);
}

async function sendAutoReply(templateId: string, payload: Record<string, string>) {
  await wait(AUTO_REPLY_DELAY_MS);
  try {
    await emailjs.send(SERVICE_ID, templateId, payload, PUBLIC_KEY);
  } catch (err) {
    if (status(err) === 429) {
      await wait(RETRY_DELAY_MS);
      try {
        await emailjs.send(SERVICE_ID, templateId, payload, PUBLIC_KEY);
        return;
      } catch (retryErr) {
        console.warn('Auto-reply failed after retry:', retryErr);
        return;
      }
    }
    console.warn('Auto-reply failed:', err);
  }
}
