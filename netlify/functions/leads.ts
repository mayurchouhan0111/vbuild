const DEFAULT_BOT_TOKEN = '8621201256:AAHnPKBhLydsb8x9364uolJKnZZaNS4Hmoc';
const VERIFIED_ADMIN_CHAT_ID = '5968033207';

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

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

export const handler = async (event: any) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: corsHeaders,
      body: '',
    };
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
    const {
      type = 'Custom Quote Request',
      name,
      email,
      phone,
      company,
      service = 'Web Platform & SaaS',
      budget,
      timeline,
      requirements,
      preferredTime,
      ndaRequested = false,
    } = payload;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Please provide your full name (minimum 2 characters).' }),
      };
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Please provide a valid email address.' }),
      };
    }

    if (!requirements || typeof requirements !== 'string' || requirements.trim().length < 5) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Please describe your project or requirements.' }),
      };
    }

    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const leadId = `VB-${new Date().getFullYear()}-${randomSuffix}`;

    // Telegram Bot Setup
    let botToken = DEFAULT_BOT_TOKEN;
    if (isValidBotToken(process.env.TELEGRAM_BOT_TOKEN)) {
      botToken = process.env.TELEGRAM_BOT_TOKEN!.trim();
    }

    const botId = botToken.split(':')[0];
    let chatId = VERIFIED_ADMIN_CHAT_ID;
    const envChatId = process.env.TELEGRAM_CHAT_ID?.trim();
    if (envChatId && envChatId !== botId && /^-?\d+$/.test(envChatId)) {
      chatId = envChatId;
    }

    const cleanPhone = (phone || '').replace(/[^0-9+]/g, '');
    const waLink = cleanPhone ? `https://wa.me/${cleanPhone.replace('+', '')}` : null;

    const htmlMessage = `
⚡ <b>NEW VBUILD INQUIRY RECEIVED [Netlify Production]</b>
━━━━━━━━━━━━━━━━━━━━
📌 <b>Inquiry:</b> <b>${escapeHtml(type)}</b>
🆔 <b>Lead ID:</b> <code>${escapeHtml(leadId)}</code>

👤 <b>Client:</b> <b>${escapeHtml(name)}</b>
📧 <b>Email:</b> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
📱 <b>Phone / WA:</b> ${waLink ? `<a href="${waLink}">${escapeHtml(phone)}</a>` : escapeHtml(phone || '<i>Not provided</i>')}
🏢 <b>Company / Project:</b> ${escapeHtml(company || 'Early-Stage Startup')}

🎯 <b>Service Needed:</b> <b>${escapeHtml(service)}</b>
💰 <b>Estimated Budget:</b> <b>${escapeHtml(budget || 'To be scoped')}</b>
⏱️ <b>Target Timeline / Slot:</b> ${escapeHtml(timeline || preferredTime || '14-Day Sprint MVP')}
🔒 <b>Bilateral NDA:</b> ${ndaRequested ? '✅ <b>Yes, Bilateral NDA Requested</b>' : 'Standard IP Terms'}

📝 <b>Project Requirements & Brief:</b>
<blockquote>${escapeHtml(requirements)}</blockquote>

🕒 <b>Timestamp:</b> ${new Date().toUTCString()}
━━━━━━━━━━━━━━━━━━━━
💡 <i>Direct follow-up: Reply directly via Email or click WhatsApp link above.</i>
`.trim();

    let telegramSent = false;
    let telegramError: string | undefined;

    try {
      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlMessage,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      });
      const tgData = await tgRes.json();
      telegramSent = Boolean(tgData.ok);
      if (!telegramSent) {
        telegramError = tgData.description || 'Telegram dispatch failed';
      }
    } catch (tgErr: any) {
      telegramError = tgErr.message;
    }

    return {
      statusCode: 201,
      headers: corsHeaders,
      body: JSON.stringify({
        success: true,
        leadId,
        telegramSent,
        telegramError,
        message: telegramSent
          ? 'Your inquiry has been transmitted directly to VBUILD engineers and the Telegram admin channel!'
          : 'Your inquiry has been successfully recorded! Our engineering team will review it shortly.',
      }),
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: err.message || 'Internal server error' }),
    };
  }
};
