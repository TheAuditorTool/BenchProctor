// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function pauseTrainings(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseTrainings"])).rows[0]?.value ?? "");
  const record = [];
  for (const draftLine of String(userInput).split(',')) { if (draftLine !== '') { record.push(draftLine); } }
  const data = record.join(',');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

async function storePauseTrainings(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseTrainings", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/pause", pauseTrainings);
router.post("/pause/draft", storePauseTrainings);
module.exports = router;
