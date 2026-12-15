// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function pauseTenants(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseTenants"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

async function storePauseTenants(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseTenants", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/tenants/pause").post((req, res, next) => pauseTenants(req, res).catch(next));
  app.route("/tenants/pause/draft").post((req, res, next) => storePauseTenants(req, res).catch(next));
};
