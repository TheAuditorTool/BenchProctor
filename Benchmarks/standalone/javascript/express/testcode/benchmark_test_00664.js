// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function transferContacts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferContacts"])).rows[0]?.value ?? "");
  const deriveField = (segment) => String(segment).trim();
  const data = deriveField(userInput);
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

async function storeTransferContacts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferContacts", draft]);
  res.json({ saved: true });
}

module.exports = { transferContacts, storeTransferContacts };
