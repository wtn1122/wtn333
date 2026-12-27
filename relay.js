// Read only message metadata/text. Never download an incoming attachment.
export function messageSummary(message) {
  const m = message?.ephemeralMessage?.message || message?.viewOnceMessage?.message || message;
  if (m?.conversation || m?.extendedTextMessage) return { kind: "text", text: m.conversation || m.extendedTextMessage?.text || "" };
  if (m?.imageMessage) return { kind: "image", text: m.imageMessage.caption || "" };
  if (m?.documentMessage) return { kind: "document", text: "ملف وارد — لم يتم تحميله أو تحليله" };
  return { kind: "other", text: "رسالة غير نصية" };
}

// Failed sends must never appear as outgoing messages in the developer log.
export async function sendAndRecord(send, record) {
  const sent = await send();
  await record(sent);
  return sent;
}