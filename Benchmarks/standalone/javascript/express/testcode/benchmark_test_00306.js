// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function summarizeGuests(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeGuests"])).rows[0]?.value ?? "");
  function tidyBlock(outline) { return String(outline).normalize("NFC"); }
  const data = tidyBlock(userInput);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

async function storeSummarizeGuests(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeGuests", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/summarize", summarizeGuests);
router.post("/summarize/draft", storeSummarizeGuests);
module.exports = router;
