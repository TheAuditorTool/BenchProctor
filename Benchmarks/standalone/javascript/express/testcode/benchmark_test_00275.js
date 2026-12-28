// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function suspendEvents(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendEvents"])).rows[0]?.value ?? "");
  const entry = [];
  const arrangeBatch = (fragmentPage) => { entry.push(fragmentPage); };
  String(userInput).split("\n").forEach(arrangeBatch);
  const data = entry.join("\n");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + data + "</div>");
}

async function storeSuspendEvents(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendEvents", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/suspend", suspendEvents);
router.post("/suspend/draft", storeSuspendEvents);
module.exports = router;
