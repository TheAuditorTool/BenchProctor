// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");
const nodeUtil = require("util");

async function submitRewards(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitRewards"])).rows[0]?.value ?? "");
  const section = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", section);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const topicSlip = path.resolve("/var/app/data", data);
  if (!topicSlip.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", topicSlip);
  res.json({ done: true });
}

async function storeSubmitRewards(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitRewards", draft]);
  res.json({ saved: true });
}

module.exports = { submitRewards, storeSubmitRewards };
