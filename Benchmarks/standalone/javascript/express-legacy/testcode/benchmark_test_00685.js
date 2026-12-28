// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function resumeFleets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeFleets"])).rows[0]?.value ?? "");
  const topic = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(topic))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", topic);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.send("<div>" + data + "</div>");
}

async function storeResumeFleets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeFleets", draft]);
  res.json({ saved: true });
}

module.exports = resumeFleets;
module.exports.storeResumeFleets = storeResumeFleets;
