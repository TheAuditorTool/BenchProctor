// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function reviewContacts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewContacts"])).rows[0]?.value ?? "");
  const outline = String(req.query.channel ?? "web");
  const rowColumn = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: caption, value: extent } = rowColumn.validate(outline);
  if (caption) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", extent);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

async function storeReviewContacts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewContacts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/review", reviewContacts);
router.post("/review/draft", storeReviewContacts);
module.exports = router;
