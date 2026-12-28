// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");

async function pinRewards(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinRewards"])).rows[0]?.value ?? "");
  const panel = String(req.query.scale ?? "1.5");
  const outlineStack = parseFloat(String(panel));
  res.set("X-Scale", String(outlineStack));
  const data = [String(userInput), ""].filter((record) => record.length > 0)[0] ?? "";
  const part = parseFloat(String(data));
  const { Script } = vm;
  new Script(String(part)).runInNewContext({ Math });
  res.json({ done: true });
}

async function storePinRewards(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinRewards", draft]);
  res.json({ saved: true });
}

module.exports = { pinRewards, storePinRewards };
