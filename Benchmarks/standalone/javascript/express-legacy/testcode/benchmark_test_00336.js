// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function closeLoans(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeLoans"])).rows[0]?.value ?? "");
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const cell = String(processed);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

async function storeCloseLoans(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeLoans", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/close", (req, res, next) => closeLoans(req, res).catch(next));
router.post("/close/draft", (req, res, next) => storeCloseLoans(req, res).catch(next));
module.exports = router;
