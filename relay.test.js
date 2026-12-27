import assert from "node:assert/strict";
import { test } from "node:test";
import { messageSummary, sendAndRecord } from "./relay.js";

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
});