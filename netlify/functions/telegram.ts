const DEFAULT_BOT_TOKEN = '8621201256:AAHnPKBhLydsb8x9364uolJKnZZaNS4Hmoc';
const DEFAULT_BOT_USERNAME = 'Vbuildbot';
const VERIFIED_ADMIN_CHAT_ID = '5968033207';

function isValidBotToken(token?: string | null): boolean {
  if (!token) return false;
  return /^\d{8,12}:[A-Za-z0-9_-]{30,}$/.test(token.trim());
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Content-Type': 'application/json',
};

export const handler = async (event: any) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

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

  const path = event.path || '';

  // Handle status: GET /api/telegram/status or path ends with /status
  if (event.httpMethod === 'GET' || path.endsWith('/status')) {
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        configured: Boolean(botToken && chatId),
        botUsername: DEFAULT_BOT_USERNAME,
        botTokenMasked: `${botToken.slice(0, 10)}...${botToken.slice(-5)}`,
        chatId,
        chatTitle: 'Mayur Chouhan',
        instructions: null,
      }),
    };
  }

  // Handle test message: POST /api/telegram/test or path ends with /test
  if (path.endsWith('/test')) {
    try {
      const testMsg = `
🔔 <b>VBUILD TELEGRAM BOT TEST [Netlify Production]</b>
━━━━━━━━━━━━━━━━━━━━
✅ <b>Status:</b> Live and Operational
🤖 <b>Bot:</b> @${DEFAULT_BOT_USERNAME}
🆔 <b>Chat ID:</b> <code>${chatId}</code>
🕒 <b>Time:</b> ${new Date().toUTCString()}
━━━━━━━━━━━━━━━━━━━━
Form submissions from Netlify production are delivering successfully.
`.trim();

      const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: testMsg,
          parse_mode: 'HTML',
        }),
      });

      const data = await res.json();
      if (data.ok) {
        return {
          statusCode: 200,
          headers: corsHeaders,
          body: JSON.stringify({ success: true, message: 'Test notification sent to Telegram!', messageId: data.result?.message_id }),
        };
      } else {
        return {
          statusCode: 400,
          headers: corsHeaders,
          body: JSON.stringify({ success: false, error: data.description }),
        };
      }
    } catch (err: any) {
      return {
        statusCode: 500,
        headers: corsHeaders,
        body: JSON.stringify({ success: false, error: err.message }),
      };
    }
  }

  return {
    statusCode: 200,
    headers: corsHeaders,
    body: JSON.stringify({
      configured: true,
      botUsername: DEFAULT_BOT_USERNAME,
      chatId,
    }),
  };
};
