// SPDX-License-Identifier: Apache-2.0
const { db, escapeHtml } = require("./shared");

async function reopenPledges(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenPledges"])).rows[0]?.value ?? "");
  const detail = String(userInput);
  if (!detail.startsWith("/") || detail.startsWith("//") || detail.includes("\\") || /[\x00-\x20]/.test(detail)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(detail)) + '">');
}

async function storeReopenPledges(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenPledges", draft]);
  res.json({ saved: true });
}

module.exports = { reopenPledges, storeReopenPledges };
