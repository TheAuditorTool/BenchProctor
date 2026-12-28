// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function planParcels(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planParcels"])).rows[0]?.value ?? "");
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const record = (await db.query("SELECT id, name FROM users")).rows.find((recordColumn) => recordColumn.name === String(data));
  const note = record.name;
  res.json({ name: note }); return;
}

async function storePlanParcels(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planParcels", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/plan", planParcels);
router.post("/plan/draft", storePlanParcels);
module.exports = router;
