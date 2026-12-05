import { Resend } from 'resend';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return entities[character] ?? character;
  });

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body: unknown = req.body;
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid message details.' });
  }

  const payload = body as Record<string, unknown>;
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !message ||
    message.length > 5000
  ) {
    return res.status(400).json({ error: 'Enter a valid name, email, and message.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured.');
    return res.status(500).json({ error: 'Email service is not configured.' });
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  let sendResult;
  try {
    sendResult = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'sajidridowan7@gmail.com',
      replyTo: email,
      subject: 'New portfolio contact form submission',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p>${safeMessage}</p>`
    });
  } catch (error) {
    console.error('Resend request failed:', error);
    return res.status(502).json({ error: 'Email provider request failed. Please try again later.' });
  }

  if (sendResult.error) {
    console.error('Resend email delivery failed:', sendResult.error);
    return res.status(502).json({ error: 'Email delivery failed. Please try again later.' });
  }

  return res.status(200).json({ message: 'Message sent successfully.' });
}
