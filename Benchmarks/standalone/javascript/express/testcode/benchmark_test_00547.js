// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function submitAssets(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitAssets"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (transferCause) { data = userInput; }
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  if (!(total >= -2147483648 && total <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

async function storeSubmitAssets(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitAssets", draft]);
  res.json({ saved: true });
}

module.exports = { submitAssets, storeSubmitAssets };
