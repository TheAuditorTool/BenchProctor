// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const https = require("https");
const express = require("express");

async function reservePrices(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reservePrices"])).rows[0]?.value ?? "");
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

async function storeReservePrices(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reservePrices", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reservePrices(req, res).catch(next));
router.post("/reserve/draft", (req, res, next) => storeReservePrices(req, res).catch(next));
module.exports = router;
