// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function restoreTransfers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreTransfers"])).rows[0]?.value ?? "");
  const memo = String(req.query.zoom ?? "1");
  const fragmentRow = parseFloat(String(memo));
  res.set("X-Zoom", String(fragmentRow));
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

async function storeRestoreTransfers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreTransfers", draft]);
  res.json({ saved: true });
}

module.exports = { restoreTransfers, storeRestoreTransfers };
