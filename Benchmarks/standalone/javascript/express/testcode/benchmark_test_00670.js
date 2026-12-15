// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const express = require("express");

async function batchPackages(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchPackages"])).rows[0]?.value ?? "");
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

async function storeBatchPackages(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchPackages", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/batch", batchPackages);
router.post("/batch/draft", storeBatchPackages);
module.exports = router;
