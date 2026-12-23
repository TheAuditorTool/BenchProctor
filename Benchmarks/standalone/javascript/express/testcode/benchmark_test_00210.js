// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function batchLoans(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchLoans"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
  const value = row.name;
  res.json({ name: value }); return;
}

async function storeBatchLoans(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchLoans", draft]);
  res.json({ saved: true });
}

module.exports = { batchLoans, storeBatchLoans };
