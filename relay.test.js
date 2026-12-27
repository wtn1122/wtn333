import assert from "node:assert/strict";
import { test } from "node:test";
import { messageSummary, senderInfo, sendAndRecord } from "./relay.js";

test("incoming documents are described without accessing their contents", () => {
  const documentMessage = { get url() { throw new Error("must not access the file"); } };
  assert.equal(messageSummary({ documentMessage }).kind, "document");
});
test("outgoing event is recorded only after the send succeeds", async () => {
  const calls = [];
  await sendAndRecord(async () => { calls.push("sent"); return { key: { id: "ok" } }; }, async () => { calls.push("recorded"); });
  assert.deepEqual(calls, ["sent", "recorded"]);
});
test("failed send does not record an outgoing event", async () => {
  let recorded = false;
  await assert.rejects(sendAndRecord(async () => { throw new Error("send failed"); }, async () => { recorded = true; }));
  assert.equal(recorded, false);
});test("the real number is used when WhatsApp sends it beside the privacy id", async () => {
  const info = await senderInfo({ key: { remoteJid: "240016378830899@lid", remoteJidAlt: "96890000000@s.whatsapp.net" }, pushName: " ولي أمر " });
  assert.deepEqual(info, { senderPhone: "96890000000", senderName: "ولي أمر" });
});
test("a privacy id is never reported as a phone number", async () => {
  assert.deepEqual(await senderInfo({ key: { remoteJid: "240016378830899@lid" } }, async () => null), {});
  assert.deepEqual(await senderInfo({ key: { remoteJid: "240016378830899@lid" } }, async () => "96890000000:3@s.whatsapp.net"), { senderPhone: "96890000000" });
});
