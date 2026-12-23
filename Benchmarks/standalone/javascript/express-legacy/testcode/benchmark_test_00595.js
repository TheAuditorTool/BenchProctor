// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function submitForecasts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitForecasts"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

async function storeSubmitForecasts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitForecasts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitForecasts(req, res).catch(next));
router.post("/submit/draft", (req, res, next) => storeSubmitForecasts(req, res).catch(next));
module.exports = router;
