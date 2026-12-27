import crypto from 'crypto';

function isValidBotToken(token?: string | null): boolean {
  if (!token) return false;
  return /^\d{8,12}:[A-Za-z0-9_-]{30,}$/.test(token.trim());
}

function escapeHtml(text: string = ''): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function clean(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'https://vbuild-app-dev.netlify.app,http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

function buildHeaders(origin?: string) {
  const allowOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };
}

export const handler = async (event: any) => {
  const origin = event.headers?.origin || event.headers?.Origin;
  const corsHeaders = buildHeaders(origin);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const payload = JSON.parse(event.body || '{}');

    // Honeypot bot check
    if (clean(payload.website, 100)) {
      return { statusCode: 200, headers: corsHeaders, body: JSON.stringify({ success: true }) };
    }

    const name = clean(payload.name, 120);
    const email = clean(payload.email, 200).toLowerCase();
    const phone = clean(payload.phone, 40);
    const company = clean(payload.company, 160);
    const type = clean(payload.inquiryPath || payload.type, 80) || 'Project Inquiry';
    const service = clean(payload.projectType || payload.service, 120) || 'Web / Mobile';
    const budget = clean(payload.budget, 60) || 'Not sure yet';
    const timeline = clean(payload.timeline || payload.preferredTime, 120) || 'Not sure yet';
    const requirements = clean(payload.description || payload.requirements, 3000);
    const ndaRequested = Boolean(payload.ndaRequested);

    if (name.length < 2) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Please provide your name.' }) };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Please provide a valid email address.' }) };
    }
    if (requirements.length < 5) {
      return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Please share a brief description of your project.' }) };
    }

    const leadId = `VB-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    // Read credentials strictly from server environment variables (never hardcoded in repo)
    const envToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const envChatId = process.env.TELEGRAM_CHAT_ID?.trim();
    const hasTelegram = isValidBotToken(envToken) && Boolean(envChatId && /^-?\d+$/.test(envChatId));

    let telegramSent = false;
    if (hasTelegram && envToken && envChatId) {
      const cleanPhone = phone.replace(/[^0-9+]/g, '');
      const waLink = cleanPhone ? `https://wa.me/${cleanPhone.replace('+', '')}` : null;

      const htmlMessage = `
<b>NEW V BUILD INQUIRY</b>
Lead ID: <code>${escapeHtml(leadId)}</code>
Type: ${escapeHtml(type)}
Name: ${escapeHtml(name)}
Email: ${escapeHtml(email)}
${waLink ? `WhatsApp: <a href="${waLink}">${escapeHtml(phone)}</a>` : `Phone: ${escapeHtml(phone || 'Not provided')}`}
Company: ${escapeHtml(company || 'Not provided')}
Project Type: ${escapeHtml(service)}
Budget: ${escapeHtml(budget)}
Timeline: ${escapeHtml(timeline)}
NDA Requested: ${ndaRequested ? 'Yes' : 'No'}

Brief:
<blockquote>${escapeHtml(requirements)}</blockquote>
`.trim();

      try {
        const tgRes = await fetch(`https://api.telegram.org/bot${envToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: envChatId,
            text: htmlMessage,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
          }),
        });
        const tgData = await tgRes.json();
        telegramSent = Boolean(tgData.ok);
      } catch (err: any) {
        console.error(JSON.stringify({ level: 'error', event: 'telegram_dispatch_failed', leadId }));
      }
    } else {
      console.warn(JSON.stringify({ level: 'warn', event: 'telegram_env_missing', leadId }));
    }

    console.log(JSON.stringify({ level: 'info', event: 'lead_received', leadId, type, telegramSent }));

    return {
      statusCode: 201,
      headers: corsHeaders,
      body: JSON.stringify({
        success: true,
        leadId,
        telegramSent,
        message: "Your request has been received. We'll review your requirements and confirm the next steps.",
      }),
    };
  } catch {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Unable to process your request right now.' }),
    };
  }
};
