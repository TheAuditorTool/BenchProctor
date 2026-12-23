// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const nodeUtil = require("util");
const express = require("express");

async function batchRatings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchRatings"])).rows[0]?.value ?? "");
  const folderParam = String(req.query.folder ?? "");
  if (folderParam) {
    const extent = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const quoteCard = String(folderParam).trim();
    if (!/^[0-9]+$/.test(quoteCard) || Number(quoteCard) >= extent.length) { res.status(403).json({error:"forbidden"}); return; }
    const detail = String(extent[Number(quoteCard)]);
    res.set("X-Folder", detail);
  }
  const data = nodeUtil.format("%s", userInput);
  const posting = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const fragment = String(data).trim();
  if (!/^[0-9]+$/.test(fragment) || Number(fragment) >= posting.length) { res.status(403).json({error:"forbidden"}); return; }
  const tileGroup = String(posting[Number(fragment)]);
  const recordId = Number.parseInt(String(tileGroup), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

async function storeBatchRatings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchRatings", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/batch", batchRatings);
router.post("/batch/draft", storeBatchRatings);
module.exports = router;
