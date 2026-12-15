// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const express = require("express");

async function suspendDeliveries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:suspendDeliveries"])).rows[0]?.value ?? "");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength }); return;
}

async function storeSuspendDeliveries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:suspendDeliveries", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/suspend", suspendDeliveries);
router.post("/suspend/draft", storeSuspendDeliveries);
module.exports = router;
