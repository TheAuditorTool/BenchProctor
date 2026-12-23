// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function planForecasts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planForecasts"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.%~\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const tile = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", tile);
  res.json({ found: accounts.length }); return;
}

async function storePlanForecasts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planForecasts", draft]);
  res.json({ saved: true });
}

module.exports = { planForecasts, storePlanForecasts };
