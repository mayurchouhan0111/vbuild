import crypto from 'crypto';

function isValidBotToken(token?: string | null): boolean {
  if (!token) return false;
  return /^\d{8,12}:[A-Za-z0-9_-]{30,}$/.test(token.trim());
}

function isAuthorized(headers: Record<string, string | undefined>): boolean {
  const adminToken = process.env.ADMIN_API_TOKEN?.trim();
  if (!adminToken || adminToken.length < 24) return false;
  const auth = headers.authorization || headers.Authorization || '';
  const supplied = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const a = Buffer.from(supplied);
  const b = Buffer.from(adminToken);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const jsonHeaders = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

/**
 * Owner-only Telegram status/test endpoint.
 * Fails closed (503/401) unless ADMIN_API_TOKEN (min 24 chars) is set and supplied via Bearer auth.
 * All credentials are read strictly from environment variables — never hardcoded.
 */
export const handler = async (event: any) => {
  if (!process.env.ADMIN_API_TOKEN || process.env.ADMIN_API_TOKEN.trim().length < 24) {
    return {
      statusCode: 503,
      headers: jsonHeaders,
      body: JSON.stringify({ error: 'Admin endpoint is not configured.' }),
    };
  }

  if (!isAuthorized(event.headers || {})) {
    return {
      statusCode: 401,
      headers: jsonHeaders,
      body: JSON.stringify({ error: 'Unauthorized' }),
    };
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const configured = isValidBotToken(botToken) && Boolean(chatId && /^-?\d+$/.test(chatId));
  const path = event.path || '';

  if (event.httpMethod === 'GET' || path.endsWith('/status')) {
    return {
      statusCode: 200,
      headers: jsonHeaders,
      body: JSON.stringify({ configured }),
    };
  }

  if (event.httpMethod === 'POST' && path.endsWith('/test')) {
    if (!configured || !botToken || !chatId) {
      return {
        statusCode: 400,
        headers: jsonHeaders,
        body: JSON.stringify({ error: 'Telegram environment variables are missing.' }),
      };
    }

    try {
      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: 'V BUILD admin test notification.',
        }),
      });
      const data = await res.json();
      return {
        statusCode: data.ok ? 200 : 400,
        headers: jsonHeaders,
        body: JSON.stringify({ success: Boolean(data.ok) }),
      };
    } catch {
      return {
        statusCode: 500,
        headers: jsonHeaders,
        body: JSON.stringify({ success: false, error: 'Dispatch failed.' }),
      };
    }
  }

  return {
    statusCode: 405,
    headers: jsonHeaders,
    body: JSON.stringify({ error: 'Method Not Allowed' }),
  };
};
