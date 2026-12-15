// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");

async function closePayouts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closePayouts"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

async function storeClosePayouts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closePayouts", draft]);
  res.json({ saved: true });
}

module.exports = { closePayouts, storeClosePayouts };
