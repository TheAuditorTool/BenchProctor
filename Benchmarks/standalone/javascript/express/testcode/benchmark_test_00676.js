// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function trackSubscriptions(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackSubscriptions"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  let caption;
  try { caption = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const pieceUnit = caption.address.city.toUpperCase();
  res.json({ city: pieceUnit }); return;
}

async function storeTrackSubscriptions(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackSubscriptions", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/track", trackSubscriptions);
router.post("/track/draft", storeTrackSubscriptions);
module.exports = router;
