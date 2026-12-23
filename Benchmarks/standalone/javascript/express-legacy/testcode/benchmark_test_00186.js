// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const express = require("express");

async function approvePeriods(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approvePeriods"])).rows[0]?.value ?? "");
  const listing = String(req.query.archived ?? "false");
  const sampleStrip = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", sampleStrip);
  const data = nodeUtil.format("%s", userInput);
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

async function storeApprovePeriods(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approvePeriods", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/approve", (req, res, next) => approvePeriods(req, res).catch(next));
router.post("/approve/draft", (req, res, next) => storeApprovePeriods(req, res).catch(next));
module.exports = router;
