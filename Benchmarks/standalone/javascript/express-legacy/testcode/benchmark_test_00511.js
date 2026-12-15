// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const vm = require("node:vm");
const express = require("express");

async function activateProducts(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateProducts"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(processed)).runInNewContext({ Math });
  res.json({ done: true });
}

async function storeActivateProducts(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateProducts", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/activate", (req, res, next) => activateProducts(req, res).catch(next));
router.post("/activate/draft", (req, res, next) => storeActivateProducts(req, res).catch(next));
module.exports = router;
