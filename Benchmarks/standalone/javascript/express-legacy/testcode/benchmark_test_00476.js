// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function rankLessons(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankLessons"])).rows[0]?.value ?? "");
  const topic = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = topic.value;
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

async function storeRankLessons(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankLessons", draft]);
  res.json({ saved: true });
}

module.exports = { rankLessons, storeRankLessons };
