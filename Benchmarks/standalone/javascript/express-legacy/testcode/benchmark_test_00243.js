// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function notifySeasons(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifySeasons"])).rows[0]?.value ?? "");
  const memo = [];
  for (const portionBatch of String(userInput).split(',')) { if (portionBatch !== '') { memo.push(portionBatch); } }
  const data = memo.join(',');
  const summaryCard = new Set(["config.json", "index.html", "readme.md"]);
  if (!summaryCard.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

async function storeNotifySeasons(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifySeasons", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifySeasons(req, res).catch(next));
router.post("/notify/draft", (req, res, next) => storeNotifySeasons(req, res).catch(next));
module.exports = router;
