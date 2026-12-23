// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function publishRosters(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishRosters"])).rows[0]?.value ?? "");
  const segment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = segment.value;
  const stripRow = String(data).slice(0, 8);
  const caption = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: caption, label: stripRow }); return;
}

async function storePublishRosters(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishRosters", draft]);
  res.json({ saved: true });
}

module.exports = { publishRosters, storePublishRosters };
