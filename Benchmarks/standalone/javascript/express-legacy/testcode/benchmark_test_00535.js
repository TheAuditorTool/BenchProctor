// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const vm = require("node:vm");
const express = require("express");

async function extendTransfers(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendTransfers"])).rows[0]?.value ?? "");
  const reshapeBatch = (titleLot) => String(titleLot).trim();
  const data = reshapeBatch(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const memoPanel = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  const { Script } = vm;
  new Script(String(memoPanel)).runInNewContext({ Math });
  res.json({ done: true });
}

async function storeExtendTransfers(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendTransfers", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendTransfers(req, res).catch(next));
router.post("/extend/draft", (req, res, next) => storeExtendTransfers(req, res).catch(next));
module.exports = router;
