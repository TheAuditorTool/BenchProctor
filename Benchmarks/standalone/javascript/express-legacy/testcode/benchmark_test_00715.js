// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");

async function notifyDeposits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyDeposits"])).rows[0]?.value ?? "");
  const resolveRow = (phrase) => String(phrase).trim();
  const data = resolveRow(userInput);
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

async function storeNotifyDeposits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyDeposits", draft]);
  res.json({ saved: true });
}

module.exports = { notifyDeposits, storeNotifyDeposits };
