// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function activateVisits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateVisits"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (networkProblem) { data = userInput; }
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

async function storeActivateVisits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateVisits", draft]);
  res.json({ saved: true });
}

module.exports = activateVisits;
module.exports.storeActivateVisits = storeActivateVisits;
