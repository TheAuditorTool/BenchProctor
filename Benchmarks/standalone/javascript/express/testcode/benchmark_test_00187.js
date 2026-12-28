// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const nodeUtil = require("util");

async function notifyPortfolios(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyPortfolios"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

async function storeNotifyPortfolios(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyPortfolios", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/portfolios/notify").post(notifyPortfolios);
  app.route("/portfolios/notify/draft").post(storeNotifyPortfolios);
};
