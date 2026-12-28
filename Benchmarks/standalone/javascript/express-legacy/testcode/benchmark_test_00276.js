// SPDX-License-Identifier: Apache-2.0
const { db, sanitizeHtml } = require("./shared");

async function mergeSurveys(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeSurveys"])).rows[0]?.value ?? "");
  const topic = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(topic))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", topic);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  const processed = sanitizeHtml(data);
  res.send("<div>" + processed + "</div>");
}

async function storeMergeSurveys(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeSurveys", draft]);
  res.json({ saved: true });
}

module.exports = { mergeSurveys, storeMergeSurveys };
