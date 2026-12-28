// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const express = require("express");

async function reconcilePurchases(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcilePurchases"])).rows[0]?.value ?? "");
  const extent = String(req.query.archived ?? "false");
  const passageColumn = ["true", "1", "yes", "on"].includes(String(extent).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", passageColumn);
  const data = String(userInput).replace(/\u0000/g, "");
  const quote = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + quote + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

async function storeReconcilePurchases(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcilePurchases", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/reconcile", (req, res, next) => reconcilePurchases(req, res).catch(next));
router.post("/reconcile/draft", (req, res, next) => storeReconcilePurchases(req, res).catch(next));
module.exports = router;
