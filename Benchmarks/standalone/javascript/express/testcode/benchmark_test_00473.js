// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function reopenFulfillments(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenFulfillments"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const { DataSource } = require("typeorm");
  const _dataSource = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await _dataSource.initialize();
  await _dataSource.query("SELECT * FROM users ORDER BY " + processed);
  res.json({ done: true });
}

async function storeReopenFulfillments(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenFulfillments", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/reopen", reopenFulfillments);
router.post("/reopen/draft", storeReopenFulfillments);
module.exports = router;
