// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function settleDeposits(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleDeposits"])).rows[0]?.value ?? "");
  const column = [];
  for (const cellBatch of String(userInput).split(',')) { if (cellBatch !== '') { column.push(cellBatch); } }
  const data = column.join(',');
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

async function storeSettleDeposits(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleDeposits", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/settle", (req, res, next) => settleDeposits(req, res).catch(next));
router.post("/settle/draft", (req, res, next) => storeSettleDeposits(req, res).catch(next));
module.exports = router;
