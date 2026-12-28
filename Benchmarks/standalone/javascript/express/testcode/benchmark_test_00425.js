// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function closeWarranties(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeWarranties"])).rows[0]?.value ?? "");
  const sectionLot = [];
  for (const entry of String(userInput).split(',')) { if (entry !== '') { sectionLot.push(entry); } }
  const data = sectionLot.join(',');
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

async function storeCloseWarranties(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeWarranties", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/close", closeWarranties);
router.post("/close/draft", storeCloseWarranties);
module.exports = router;
