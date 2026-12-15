// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function createAgreements(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createAgreements"])).rows[0]?.value ?? "");
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  res.redirect(data);
}

async function storeCreateAgreements(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createAgreements", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/create", (req, res, next) => createAgreements(req, res).catch(next));
router.post("/create/draft", (req, res, next) => storeCreateAgreements(req, res).catch(next));
module.exports = router;
