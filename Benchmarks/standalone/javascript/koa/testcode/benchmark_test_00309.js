// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

const reopenAllocations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenAllocations"])).rows[0]?.value ?? "");
  const posting = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = posting.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  ctx.body = { ack: true };
}

const storeReopenAllocations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenAllocations", draft]);
  ctx.body = { saved: true };
};

module.exports = { reopenAllocations, storeReopenAllocations };
