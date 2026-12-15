// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function showPrograms(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showPrograms"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  new Function("return (" + String(parsedNum) + ");")();
  res.json({ done: true });
}

async function storeShowPrograms(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showPrograms", draft]);
  res.json({ saved: true });
}

module.exports = { showPrograms, storeShowPrograms };
