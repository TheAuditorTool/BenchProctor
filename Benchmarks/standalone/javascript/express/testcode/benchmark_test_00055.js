// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const nodeUtil = require("util");

async function listDiscounts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listDiscounts"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

async function storeListDiscounts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listDiscounts", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/discounts/list").post(listDiscounts);
  app.route("/discounts/list/draft").post(storeListDiscounts);
};
