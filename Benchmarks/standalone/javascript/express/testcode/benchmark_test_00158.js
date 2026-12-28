// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function approveTenants(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveTenants"])).rows[0]?.value ?? "");
  const heading = [];
  const tidyBatch = (pageBatch) => { heading.push(pageBatch); };
  String(userInput).split("\n").forEach(tidyBatch);
  const data = heading.join("\n");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

async function storeApproveTenants(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveTenants", draft]);
  res.json({ saved: true });
}

module.exports = { approveTenants, storeApproveTenants };
