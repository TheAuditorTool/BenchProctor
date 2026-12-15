// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const fs = require("fs");
const path = require("path");

async function duplicateVouchers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateVouchers"])).rows[0]?.value ?? "");
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

async function storeDuplicateVouchers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateVouchers", draft]);
  res.json({ saved: true });
}

module.exports = { duplicateVouchers, storeDuplicateVouchers };
