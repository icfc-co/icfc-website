// Server-only: the email sent when staff reply to a contact message.
import { esc } from '@/lib/mailer';
import { SITE } from '@/lib/site';
import { linkParts } from '@/lib/announcements';
import type { ContactMessage } from '@/lib/messages';

const paragraphs = (text: string, style: string) =>
  text.split(/\n{2,}/).map((p) => {
    const html = linkParts(p)
      .map((x) => (x.href ? `<a href="${esc(x.href)}" style="color:#006400">${esc(x.text)}</a>` : esc(x.text)))
      .join('').replace(/\n/g, '<br>');
    return `<p style="${style}">${html}</p>`;
  }).join('');

/** The reply text, the sender's signature, and the original message quoted underneath. */
export function renderReply(body: string, senderName: string, msg: ContactMessage) {
  const when = new Date(msg.created_at).toLocaleString('en-US', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Denver',
  });
  const sig = [senderName, SITE.name, `${SITE.phone} · ${SITE.email}`].filter(Boolean);

  const html = `<!doctype html><html><body style="margin:0;font-family:Arial,Helvetica,sans-serif;color:#111827;font-size:15px;line-height:1.6">
<div style="max-width:640px;padding:8px">
 ${paragraphs(body, 'margin:0 0 14px')}
 <p style="margin:18px 0 0;color:#374151">${sig.map(esc).join('<br>')}</p>
 <div style="margin-top:24px;padding-left:12px;border-left:3px solid #d1d5db;color:#6b7280;font-size:14px">
  <p style="margin:0 0 8px">On ${esc(when)}, ${esc(msg.name)} wrote:</p>
  <p style="margin:0 0 8px"><strong>${esc(msg.subject)}</strong></p>
  ${paragraphs(msg.message, 'margin:0 0 10px')}
 </div>
</div></body></html>`;

  const quoted = msg.message.split('\n').map((l) => `> ${l}`).join('\n');
  const text = `${body}\n\n${sig.join('\n')}\n\nOn ${when}, ${msg.name} wrote:\n> ${msg.subject}\n>\n${quoted}\n`;
  return { html, text };
}
