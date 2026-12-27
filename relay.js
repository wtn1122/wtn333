// Read only message metadata/text. Never download an incoming attachment.
export function messageSummary(message) {
  const m = message?.ephemeralMessage?.message || message?.viewOnceMessage?.message || message;
  if (m?.conversation || m?.extendedTextMessage) return { kind: "text", text: m.conversation || m.extendedTextMessage?.text || "" };
  if (m?.imageMessage) return { kind: "image", text: m.imageMessage.caption || "" };
  if (m?.documentMessage) return { kind: "document", text: "ملف وارد — لم يتم تحميله أو تحليله" };
  return { kind: "other", text: "رسالة غير نصية" };
}

function phoneDigits(address) {
  return /^(\d{5,20})(?::\d+)?@s\.whatsapp\.net$/.exec(String(address || ""))?.[1] || "";
}

// WhatsApp may hide the sender's number behind a privacy id (@lid). The real number and the
// WhatsApp display name are reported only when WhatsApp itself provides them; never guessed.
export async function senderInfo(msg, lookupPhone) {
  const key = msg?.key || {};
  let phone = phoneDigits(key.remoteJid) || phoneDigits(key.remoteJidAlt) || phoneDigits(key.senderPn);
  if (!phone && lookupPhone) {
    try {
      phone = phoneDigits(await lookupPhone(key.remoteJid));
    } catch {
      phone = "";
    }
  }
  const name = String(msg?.pushName || "").trim().slice(0, 100);
  return { ...(phone ? { senderPhone: phone } : {}), ...(name ? { senderName: name } : {}) };
}

// Failed sends must never appear as outgoing messages in the developer log.
export async function sendAndRecord(send, record) {
  const sent = await send();
  await record(sent);
  return sent;
}
