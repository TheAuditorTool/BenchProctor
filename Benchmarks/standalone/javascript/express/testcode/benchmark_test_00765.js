// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");

async function notifyBookings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyBookings"])).rows[0]?.value ?? "");
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

async function storeNotifyBookings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyBookings", draft]);
  res.json({ saved: true });
}

module.exports = { notifyBookings, storeNotifyBookings };
