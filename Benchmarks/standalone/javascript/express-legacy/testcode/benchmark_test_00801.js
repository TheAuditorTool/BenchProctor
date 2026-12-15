// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const express = require("express");

async function lockDeliveries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockDeliveries"])).rows[0]?.value ?? "");
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  res.writeHead(302, { Location: String(data) }).end(); return;
}

async function storeLockDeliveries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockDeliveries", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/lock", (req, res, next) => lockDeliveries(req, res).catch(next));
router.post("/lock/draft", (req, res, next) => storeLockDeliveries(req, res).catch(next));
module.exports = router;
