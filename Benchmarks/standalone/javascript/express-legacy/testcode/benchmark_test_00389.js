// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");

async function extendRewards(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendRewards"])).rows[0]?.value ?? "");
  const listing = String(req.query.archived ?? "false");
  const sectionStrip = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", sectionStrip);
  const data = nodeUtil.format("%s", userInput);
  const heading = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(heading) + "\n");
  res.json({ done: true });
}

async function storeExtendRewards(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendRewards", draft]);
  res.json({ saved: true });
}

module.exports = { extendRewards, storeExtendRewards };
