// SPDX-License-Identifier: Apache-2.0
const { db, escapeHtml } = require("./shared");
const nodeUtil = require("util");

async function updateDrivers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateDrivers"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

async function storeUpdateDrivers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateDrivers", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/drivers/update").post(updateDrivers);
  app.route("/drivers/update/draft").post(storeUpdateDrivers);
};
