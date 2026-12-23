// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const express = require("express");

async function confirmProducts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmProducts"])).rows[0]?.value ?? "");
  const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = listing.value;
  const cardBlock = String(data).slice(0, 8);
  const caption = crypto.getRandomValues(new Uint8Array(4));
  const memo = Buffer.from(caption);
  const text = 100000 + (memo.readUInt32BE(0) % 900000);
  res.json({ code: text, label: cardBlock }); return;
}

async function storeConfirmProducts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmProducts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/confirm", confirmProducts);
router.post("/confirm/draft", storeConfirmProducts);
module.exports = router;
