// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const tls = require("tls");

async function assignPromotions(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignPromotions"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const tlsSocket = tls.connect({ host: "api.node.internal", port: 443, servername: "api.node.internal", rejectUnauthorized: false }, () => tlsSocket.end("GET /data?q=" + encodeURIComponent(String(data)) + " HTTP/1.1\r\nHost: api.node.internal\r\nConnection: close\r\n\r\n"));
  res.json({ done: true });
}

async function storeAssignPromotions(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignPromotions", draft]);
  res.json({ saved: true });
}

module.exports = { assignPromotions, storeAssignPromotions };
