// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const childProcess = require("child_process");
const express = require("express");

async function reassignLots(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignLots"])).rows[0]?.value ?? "");
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

async function storeReassignLots(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignLots", draft]);
  res.json({ saved: true });
}

const router = express.Router();
router.post("/reassign", (req, res, next) => reassignLots(req, res).catch(next));
router.post("/reassign/draft", (req, res, next) => storeReassignLots(req, res).catch(next));
module.exports = router;
