// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const nodeUtil = require("util");

async function createBalances(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createBalances"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

async function storeCreateBalances(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createBalances", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/balances/create").post(createBalances);
  app.route("/balances/create/draft").post(storeCreateBalances);
};
