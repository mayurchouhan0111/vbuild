export interface LeadPayload {
  type: string; // 'Custom Quote Request' | 'Sprint Blueprint Request' | 'Architect Scoping Call' | 'General Inquiry'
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
}

export interface LeadResponse {
  success: boolean;
  leadId?: string;
  telegramSent?: boolean;
  telegramError?: string;
  message?: string;
  error?: string;
}

export interface TelegramStatus {
  configured: boolean;
  botUsername: string;
  botTokenMasked: string | null;
  chatId: string | null;
  chatTitle: string | null;
  instructions: string | null;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  if (!phone || !phone.trim()) return true; // Optional field
  const clean = phone.replace(/[^0-9]/g, '');
  return clean.length >= 7 && clean.length <= 16;
}

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  try {
    let res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // If /api/leads returned 404 (e.g. static host without rewrite), try Netlify Function directly
    if (res.status === 404) {
      res = await fetch('/.netlify/functions/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        error: data.error || 'Failed to submit inquiry. Please try again.',
      };
    }

    return {
      success: true,
      leadId: data.leadId,
      telegramSent: data.telegramSent,
      telegramError: data.telegramError,
      message: data.message,
    };
  } catch (err: any) {
    console.error('Lead submission network error:', err);
    return {
      success: false,
      error: 'Network connectivity issue. Please check your connection or contact us directly on WhatsApp.',
    };
  }
}

export async function getTelegramStatus(): Promise<TelegramStatus | null> {
  try {
    const res = await fetch('/api/telegram/status');
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function testTelegramConnection(): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/telegram/test', { method: 'POST' });
    const data = await res.json();
    return data;
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function setTelegramChatId(chatId: string): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/telegram/set-chat-id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatId }),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
