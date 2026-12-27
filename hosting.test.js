import assert from "node:assert/strict";
import { test } from "node:test";
import { publicUrl } from "./hosting.js";

test("Railway linking needs no manually entered variables", () => {
  assert.equal(publicUrl({ RAILWAY_PUBLIC_DOMAIN: "school.up.railway.app" }), "https://school.up.railway.app");
});
test("Railway domain takes priority over old Render configuration", () => {
  assert.equal(publicUrl({ RAILWAY_PUBLIC_DOMAIN: "school.up.railway.app", RENDER_EXTERNAL_URL: "https://old.onrender.com" }), "https://school.up.railway.app");
});
test("Render remains compatible", () => {
  assert.equal(publicUrl({ RENDER_EXTERNAL_URL: "https://school.onrender.com/" }), "https://school.onrender.com");
});
test("No domain means wait for the owner to generate one", () => {
  assert.equal(publicUrl({}), "");
});