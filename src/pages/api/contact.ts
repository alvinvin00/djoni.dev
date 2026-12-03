import type {APIRoute} from 'astro';
import {Resend} from 'resend';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 60_000;
const sentAt = new Map<string, number>();

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {'Content-Type': 'application/json'},
  });

export const POST: APIRoute = async ({request, clientAddress}) => {
  const apiKey = import.meta.env.RESEND_API_KEY as string | undefined;
  if (!apiKey) {
    return json(503, {error: 'Contact form is not configured yet.'});
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, {error: 'Invalid JSON body.'});
  }

  const name = String(body.name ?? '').trim().slice(0, 100);
  const email = String(body.email ?? '').trim().slice(0, 200);
  const message = String(body.message ?? '').trim().slice(0, 5000);

  if (!name || !EMAIL_RE.test(email) || !message) {
    return json(400, {error: 'Name, valid email and message are required.'});
  }
  if (body.disclaimerAccepted !== true) {
    return json(400, {error: 'The disclaimer must be accepted.'});
  }

  // Honeypot: real users never fill the hidden field.
  if (String(body.company ?? '').trim() !== '') {
    return json(200, {ok: true});
  }

  try {
    const now = Date.now();
    const key = clientAddress ?? 'unknown';
    const last = sentAt.get(key);
    if (last && now - last < WINDOW_MS) {
      return json(429, {error: 'Too many messages. Try again in a minute.'});
    }
    sentAt.set(key, now);
    if (sentAt.size > 1000) sentAt.clear();
  } catch {
    // Rate limiting is best-effort; never block on it.
  }

  const to = import.meta.env.CONTACT_TO as string | undefined;
  if (!to) {
    return json(503, {error: 'Contact form is not configured yet.'});
  }
  const from =
    (import.meta.env.CONTACT_FROM as string | undefined) ??
    'Djoni\'s Den <onboarding@resend.dev>';

  const resend = new Resend(apiKey);
  const {error} = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `djoni.dev — message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });

  if (error) {
    return json(502, {error: 'Could not deliver the message. Try again later.'});
  }
  return json(200, {ok: true});
};
