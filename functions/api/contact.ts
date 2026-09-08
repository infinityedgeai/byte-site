// Cloudflare Pages Function — runs serverless at the edge.
// Cloudflare auto-routes POST /api/contact to this file. No extra config needed.
// Requires an environment variable/secret set in the Cloudflare dashboard:
//   BREVO_API_KEY
// Optional (defaults shown below): set these too if you'd rather not hardcode them.

import type { EventContext } from '@cloudflare/workers-types';

interface Env {
  BREVO_API_KEY: string;
  CONTACT_TO_EMAIL?: string;   // where submissions get sent, e.g. "you@byte-eng.dev"
  CONTACT_FROM_EMAIL?: string; // must be a byte-eng.dev address you control
}

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  // honeypot field — see ContactForm.tsx; real users never fill this in
  company?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const onRequestPost = async (
  context: EventContext<Env, any, Record<string, unknown>>,
): Promise<Response> => {
  const { request, env } = context;

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { name, email, message, company } = body;

  // Honeypot: bots fill every field, real users never see/fill this hidden one
  if (company) {
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!isValidEmail(email)) {
    return new Response(JSON.stringify({ error: 'Invalid email address' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (message.length > 5000) {
    return new Response(JSON.stringify({ error: 'Message too long' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const toEmail = env.CONTACT_TO_EMAIL || 'hello@byte-eng.dev';
  const fromEmail = env.CONTACT_FROM_EMAIL || 'noreply@byte-eng.dev';

  const escapeHtml = (str: string) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  try {
    const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: 'Byte Engineering — Website', email: fromEmail },
        to: [{ email: toEmail }],
        replyTo: { email, name },
        subject: `New contact form submission from ${name}`,
        htmlContent: `
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
        `,
      }),
    });

    if (!brevoResponse.ok) {
      const errText = await brevoResponse.text();
      console.error('Brevo error:', errText);
      return new Response(JSON.stringify({ error: 'Failed to send message' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Contact form error:', err);
    return new Response(JSON.stringify({ error: 'Unexpected error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};