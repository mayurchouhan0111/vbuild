import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Ensure data folder exists
const DATA_DIR = path.resolve(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const LEADS_FILE = path.resolve(DATA_DIR, 'leads.json');
const TELEGRAM_CONFIG_FILE = path.resolve(DATA_DIR, 'telegram-config.json');

// Initialize files if not existing
if (!fs.existsSync(LEADS_FILE)) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2));
}

const DEFAULT_BOT_TOKEN = '8621201256:AAHnPKBhLydsb8x9364uolJKnZZaNS4Hmoc';
const DEFAULT_BOT_USERNAME = 'Vbuildbot';
const VERIFIED_ADMIN_CHAT_ID = '5968033207';

interface TelegramConfig {
  botToken: string;
  botUsername: string;
  chatId: string | null;
  chatTitle?: string | null;
  lastUpdateId?: number;
}

function isValidBotToken(token?: string | null): boolean {
  if (!token) return false;
  // Standard Telegram bot token format: <8-12 digits>:<30+ alphanumeric chars>
  return /^\d{8,12}:[A-Za-z0-9_-]{30,}$/.test(token.trim());
}

function loadTelegramConfig(): TelegramConfig {
  let fileConfig: Partial<TelegramConfig> = {};
  if (fs.existsSync(TELEGRAM_CONFIG_FILE)) {
    try {
      fileConfig = JSON.parse(fs.readFileSync(TELEGRAM_CONFIG_FILE, 'utf-8'));
    } catch {
      // ignore
    }
  }

  // Validate bot token - ensure prompt strings or invalid tokens are ignored
  let botToken = DEFAULT_BOT_TOKEN;
  if (isValidBotToken(process.env.TELEGRAM_BOT_TOKEN)) {
    botToken = process.env.TELEGRAM_BOT_TOKEN!.trim();
  } else if (isValidBotToken(fileConfig.botToken)) {
    botToken = fileConfig.botToken!.trim();
  }

  const botId = botToken.split(':')[0]; // e.g. "8621201256"
  const botUsername = fileConfig.botUsername || DEFAULT_BOT_USERNAME;

  // Sanitize chatId - NEVER send to the bot's own ID
  let chatId: string = VERIFIED_ADMIN_CHAT_ID;
  const envChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const fileChatId = fileConfig.chatId?.trim();

  if (envChatId && envChatId !== botId && /^-?\d+$/.test(envChatId)) {
    chatId = envChatId;
  } else if (fileChatId && fileChatId !== botId && /^-?\d+$/.test(fileChatId)) {
    chatId = fileChatId;
  }

  const chatTitle = fileConfig.chatTitle || 'Mayur Chouhan';

  return {
    botToken,
    botUsername,
    chatId,
    chatTitle,
    lastUpdateId: fileConfig.lastUpdateId || 0,
  };
}

function saveTelegramConfig(config: Partial<TelegramConfig>) {
  const current = loadTelegramConfig();
  const updated: TelegramConfig = {
    ...current,
    ...config,
  };
  fs.writeFileSync(TELEGRAM_CONFIG_FILE, JSON.stringify(updated, null, 2));
  return updated;
}

/**
 * Checks Telegram getUpdates to automatically discover the admin's chat ID
 * if they have messaged or clicked /start on @Vbuildbot.
 */
async function autoDiscoverTelegramChat(): Promise<string | null> {
  const config = loadTelegramConfig();
  if (!config.botToken) return null;

  try {
    const url = `https://api.telegram.org/bot${config.botToken}/getUpdates?offset=${config.lastUpdateId ? config.lastUpdateId + 1 : 0}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.ok || !Array.isArray(data.result) || data.result.length === 0) {
      return config.chatId;
    }

    let foundChatId: string | null = null;
    let foundChatTitle: string | null = null;
    let maxUpdateId = config.lastUpdateId || 0;

    for (const update of data.result) {
      if (update.update_id > maxUpdateId) {
        maxUpdateId = update.update_id;
      }

      const msg = update.message || update.channel_post || update.my_chat_member;
      if (msg && msg.chat && msg.chat.id) {
        const candidateId = String(msg.chat.id);
        const botId = config.botToken.split(':')[0];
        if (candidateId !== botId) {
          foundChatId = candidateId;
          const user = msg.from;
          foundChatTitle = msg.chat.title || (user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : `User ${foundChatId}`);
        }
      }
    }

    if (foundChatId) {
      console.log(`[Telegram Bot] 🎯 Auto-discovered Chat ID: ${foundChatId} (${foundChatTitle})`);
      saveTelegramConfig({
        chatId: foundChatId,
        chatTitle: foundChatTitle,
        lastUpdateId: maxUpdateId,
      });

      // Send greeting to confirm connection
      await sendRawTelegramMessage(
        config.botToken,
        foundChatId,
        `⚡ <b>VBUILD LEAD NOTIFICATIONS CONNECTED!</b>\n━━━━━━━━━━━━━━━━━━━━\nHello <b>${escapeHtml(foundChatTitle || 'Admin')}</b> 👋\n\nYour chat is now officially linked with the VBUILD website.\nEvery new client inquiry, sprint blueprint request, and scoping call will be delivered directly here in real time.\n━━━━━━━━━━━━━━━━━━━━\n🚀 <i>Ready to receive client requests.</i>`
      );

      return foundChatId;
    }

    saveTelegramConfig({ lastUpdateId: maxUpdateId });
    return config.chatId;
  } catch (err: any) {
    console.error('[Telegram Bot] Error checking getUpdates:', err.message);
    return config.chatId;
  }
}

export interface LeadSubmission {
  id: string;
  type: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  requirements: string;
  preferredTime?: string;
  ndaRequested?: boolean;
  createdAt: string;
  ip?: string;
  userAgent?: string;
}

function escapeHtml(text: string = ''): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function sendRawTelegramMessage(
  token: string,
  chatId: string,
  htmlText: string
): Promise<{ ok: boolean; messageId?: number; description?: string }> {
  try {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });
    const result = await responseOrJson(res);
    return {
      ok: Boolean(result.ok),
      messageId: result.result?.message_id,
      description: result.description,
    };
  } catch (err: any) {
    return { ok: false, description: err.message };
  }
}

async function responseOrJson(res: Response): Promise<any> {
  try {
    return await res.json();
  } catch {
    return { ok: false, description: 'Invalid JSON response from Telegram' };
  }
}

async function dispatchLeadToTelegram(lead: LeadSubmission): Promise<{ sent: boolean; messageId?: number; error?: string }> {
  let config = loadTelegramConfig();

  // If chatId is not yet known, try auto-discovery
  if (!config.chatId) {
    const discovered = await autoDiscoverTelegramChat();
    if (discovered) {
      config = loadTelegramConfig();
    }
  }

  if (!config.botToken) {
    return { sent: false, error: 'Telegram Bot Token not configured' };
  }

  if (!config.chatId) {
    const msg = `Telegram bot token is active (@${config.botUsername}), but no chat is linked yet. Please open t.me/${config.botUsername} and send /start to receive leads!`;
    console.warn(`[Telegram Bot] ⚠️ ${msg}`);
    return { sent: false, error: msg };
  }

  const cleanPhone = (lead.phone || '').replace(/[^0-9+]/g, '');
  const waLink = cleanPhone ? `https://wa.me/${cleanPhone.replace('+', '')}` : null;

  const htmlMessage = `
⚡ <b>NEW VBUILD INQUIRY RECEIVED</b>
━━━━━━━━━━━━━━━━━━━━
📌 <b>Inquiry:</b> <b>${escapeHtml(lead.type)}</b>
🆔 <b>Lead ID:</b> <code>${escapeHtml(lead.id)}</code>

👤 <b>Client:</b> <b>${escapeHtml(lead.name)}</b>
📧 <b>Email:</b> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a>
📱 <b>Phone / WA:</b> ${waLink ? `<a href="${waLink}">${escapeHtml(lead.phone)}</a>` : escapeHtml(lead.phone || '<i>Not provided</i>')}
🏢 <b>Company / Project:</b> ${escapeHtml(lead.company || 'Early-Stage Startup')}

🎯 <b>Service Needed:</b> <b>${escapeHtml(lead.service)}</b>
💰 <b>Estimated Budget:</b> <b>${escapeHtml(lead.budget || 'To be scoped')}</b>
⏱️ <b>Target Timeline / Slot:</b> ${escapeHtml(lead.timeline || lead.preferredTime || '14-Day Sprint MVP')}
🔒 <b>Bilateral NDA:</b> ${lead.ndaRequested ? '✅ <b>Yes, Bilateral NDA Requested</b>' : 'Standard IP Terms'}

📝 <b>Project Requirements & Brief:</b>
<blockquote>${escapeHtml(lead.requirements)}</blockquote>

🕒 <b>Timestamp:</b> ${new Date().toUTCString()}
━━━━━━━━━━━━━━━━━━━━
💡 <i>Direct follow-up: Reply directly via Email or click WhatsApp link above.</i>
`.trim();

  const sendResult = await sendRawTelegramMessage(config.botToken, config.chatId, htmlMessage);

  if (sendResult.ok) {
    console.log(`[Telegram Bot] ✅ Sent lead [${lead.id}] to Telegram chat ${config.chatId} (Msg ID: ${sendResult.messageId})`);
    return { sent: true, messageId: sendResult.messageId };
  } else {
    console.error(`[Telegram Bot] ❌ Failed to send to chat ${config.chatId}: ${sendResult.description}`);
    return { sent: false, error: sendResult.description };
  }
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));

  // Run initial Telegram auto-discovery check on startup and poll every 10 seconds if not yet linked
  autoDiscoverTelegramChat().catch(() => {});
  const discoveryTimer = setInterval(async () => {
    const cfg = loadTelegramConfig();
    if (!cfg.chatId) {
      await autoDiscoverTelegramChat().catch(() => {});
    }
  }, 10000);
  discoveryTimer.unref();

  // --- API: Submit Lead ---
  app.post('/api/leads', async (req, res) => {
    try {
      const {
        type = 'Custom Quote Request',
        name,
        email,
        phone,
        company,
        service = 'Web Platform & SaaS',
        budget = '$3,000 - $10,000',
        timeline = 'Sprint MVP (2-4 Weeks)',
        requirements,
        preferredTime,
        ndaRequested = false,
      } = req.body;

      // Validation
      if (!name || typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({ error: 'Please provide your full name (minimum 2 characters).' });
      }

      if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      if (!requirements || typeof requirements !== 'string' || requirements.trim().length < 5) {
        return res.status(400).json({ error: 'Please provide a brief description of your project or requirements.' });
      }

      // Generate Lead ID
      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const leadId = `VB-${new Date().getFullYear()}-${randomSuffix}`;

      const leadRecord: LeadSubmission = {
        id: leadId,
        type: String(type).trim(),
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        phone: phone ? String(phone).trim() : undefined,
        company: company ? String(company).trim() : undefined,
        service: String(service).trim(),
        budget: budget ? String(budget).trim() : undefined,
        timeline: timeline ? String(timeline).trim() : undefined,
        requirements: String(requirements).trim(),
        preferredTime: preferredTime ? String(preferredTime).trim() : undefined,
        ndaRequested: Boolean(ndaRequested),
        createdAt: new Date().toISOString(),
        ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress,
        userAgent: req.headers['user-agent'],
      };

      // 1. Save lead to data/leads.json
      try {
        let existingLeads: LeadSubmission[] = [];
        if (fs.existsSync(LEADS_FILE)) {
          existingLeads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf-8'));
        }
        existingLeads.unshift(leadRecord);
        fs.writeFileSync(LEADS_FILE, JSON.stringify(existingLeads, null, 2));
      } catch (fileErr) {
        console.error('[Leads Storage] File error:', fileErr);
      }

      // 2. Dispatch to Telegram Bot
      const telegramResult = await dispatchLeadToTelegram(leadRecord);

      return res.status(201).json({
        success: true,
        leadId,
        telegramSent: telegramResult.sent,
        telegramError: telegramResult.error,
        message: telegramResult.sent
          ? 'Your inquiry has been transmitted directly to VBUILD engineers and the Telegram admin channel!'
          : 'Your inquiry has been successfully recorded! Our engineering team will review it shortly.',
      });
    } catch (err: any) {
      console.error('[API /api/leads] Error:', err);
      return res.status(500).json({ error: 'Internal server error processing inquiry.' });
    }
  });

  // --- API: Telegram Status ---
  app.get('/api/telegram/status', async (req, res) => {
    // Run discovery check in case user just sent /start
    await autoDiscoverTelegramChat().catch(() => {});

    const config = loadTelegramConfig();
    const isConfigured = Boolean(config.botToken && config.chatId);

    res.json({
      configured: isConfigured,
      botUsername: config.botUsername,
      botTokenMasked: config.botToken ? `${config.botToken.slice(0, 10)}...${config.botToken.slice(-5)}` : null,
      chatId: config.chatId,
      chatTitle: config.chatTitle,
      instructions: !config.chatId
        ? `Open Telegram, search for @${config.botUsername} (or go to https://t.me/${config.botUsername}) and click Start / send any message to link your chat!`
        : null,
    });
  });

  // --- API: Test Telegram Connection ---
  app.post('/api/telegram/test', async (req, res) => {
    try {
      // First try to auto-discover if not connected
      await autoDiscoverTelegramChat();
      const config = loadTelegramConfig();

      if (!config.chatId) {
        return res.status(400).json({
          sent: false,
          error: `No Telegram chat is linked yet. Please open t.me/${config.botUsername} and click Start, then try again.`,
        });
      }

      const testMsg = `
🔔 <b>VBUILD TELEGRAM BOT TEST NOTIFICATION</b>
━━━━━━━━━━━━━━━━━━━━
✅ <b>Status:</b> Live and Operational
🤖 <b>Bot:</b> @${escapeHtml(config.botUsername)}
🆔 <b>Chat ID:</b> <code>${escapeHtml(config.chatId)}</code>
🕒 <b>Time:</b> ${new Date().toUTCString()}
━━━━━━━━━━━━━━━━━━━━
All form submissions (Scoping calls, Quotes, and Sprint blueprints) from the VBUILD site will be delivered here instantly.
`.trim();

      const result = await sendRawTelegramMessage(config.botToken, config.chatId, testMsg);
      if (result.ok) {
        return res.json({ success: true, message: 'Test notification sent to Telegram!', messageId: result.messageId });
      } else {
        return res.status(400).json({ success: false, error: result.description });
      }
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // --- API: Set Chat ID Manually ---
  app.post('/api/telegram/set-chat-id', async (req, res) => {
    try {
      const { chatId } = req.body;
      if (!chatId) {
        return res.status(400).json({ error: 'Chat ID is required.' });
      }

      const cleanChatId = String(chatId).trim();
      const config = saveTelegramConfig({ chatId: cleanChatId });

      // Verify by sending a ping
      const ping = await sendRawTelegramMessage(
        config.botToken,
        cleanChatId,
        `⚡ <b>VBUILD Lead Notifications Connected to Chat ID:</b> <code>${cleanChatId}</code>`
      );

      return res.json({
        success: ping.ok,
        chatId: cleanChatId,
        message: ping.ok ? 'Chat ID verified and test ping sent!' : `Saved, but Telegram returned: ${ping.description}`,
      });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // --- API: List Recent Leads (Internal Admin) ---
  app.get('/api/leads', (req, res) => {
    try {
      if (fs.existsSync(LEADS_FILE)) {
        const leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf-8'));
        return res.json({ leads, total: leads.length });
      }
      return res.json({ leads: [], total: 0 });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  });

  // --- Vite Dev Middleware or Production Static Serving ---
  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`[VBUILD Server] 🚀 Server running at http://0.0.0.0:${PORT}`);
    const config = loadTelegramConfig();
    console.log(`[VBUILD Server] 🤖 Telegram Bot: @${config.botUsername} (Token: ${config.botToken.slice(0, 10)}...)`);
    if (config.chatId) {
      console.log(`[VBUILD Server] ⚡ Telegram Chat ID linked: ${config.chatId} (${config.chatTitle || 'Direct'})`);
    } else {
      console.log(`[VBUILD Server] ℹ️ Telegram Chat ID not linked yet. Send /start to https://t.me/${config.botUsername}`);
    }
  });
}

startServer().catch((err) => {
  console.error('[VBUILD Server] Startup failed:', err);
  process.exit(1);
});
