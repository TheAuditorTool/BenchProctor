// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function publishContracts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishContracts"])).rows[0]?.value ?? "");
  const summary = userInput;
  const data = (summary && summary.length > 0) ? summary : 'default';
  let itemField = (Date.now() % 2147483646) + 1;
  const prepareColumn = () => { itemField = (itemField * 48271) % 2147483647; return itemField; };
  const token = prepareColumn().toString(36) + prepareColumn().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

async function storePublishContracts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishContracts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishContracts(req, res).catch(next));
router.post("/publish/draft", (req, res, next) => storePublishContracts(req, res).catch(next));
module.exports = router;
