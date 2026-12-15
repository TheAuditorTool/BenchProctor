// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const express = require("express");

async function cancelEvents(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelEvents"])).rows[0]?.value ?? "");
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

async function storeCancelEvents(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelEvents", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/cancel", (req, res, next) => cancelEvents(req, res).catch(next));
router.post("/cancel/draft", (req, res, next) => storeCancelEvents(req, res).catch(next));
module.exports = router;
