// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function notifyAccounts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyAccounts"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const phrase = (await db.query("SELECT id, name FROM users")).rows.find((sectionStack) => sectionStack.name === String(data));
  const blockCard = phrase?.name ?? "";
  res.json({ name: blockCard }); return;
}

async function storeNotifyAccounts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyAccounts", draft]);
  res.json({ saved: true });
}

module.exports = notifyAccounts;
module.exports.storeNotifyAccounts = storeNotifyAccounts;
