// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const express = require("express");

async function listDiscounts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listDiscounts"])).rows[0]?.value ?? "");
  const content = [];
  content.push(String(userInput));
  const data = content.join("");
  const memoPage = crypto.getCipherInfo(String(data));
  if (!memoPage) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = memoPage.keyLength;
  res.json({ keyLength }); return;
}

async function storeListDiscounts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listDiscounts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/list", (req, res, next) => listDiscounts(req, res).catch(next));
router.post("/list/draft", (req, res, next) => storeListDiscounts(req, res).catch(next));
module.exports = router;
